/** Render the saved native CAD in an isolated SolidCraft process. Requires Node 24+. */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { createInterface } from "node:readline";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const root = fileURLToPath(new URL("../", import.meta.url));
const { values } = parseArgs({
  options: {
    cli: { type: "string", default: process.env.SOLIDCRAFT_CLI || "solidcraft-cli" },
    model: { type: "string", default: path.join(root, "cad/wheelie-fun-display.sc") },
    output: { type: "string", default: path.join(root, "cad/images") },
    only: { type: "string", default: "all" },
    frames: { type: "string", default: "25" },
    "no-animation": { type: "boolean", default: false },
  },
});
const model = path.resolve(values.model!);
const output = path.resolve(values.output!);
const stage = path.join(root, ".cache/cad-assets");
const frames = Number(values.frames);
if (!Number.isInteger(frames) || frames < 5 || frames > 101 || frames % 2 !== 1)
  throw new Error("--frames must be an odd integer from 5 to 101");
for (const directory of [output, stage]) {
  const relative = path.relative(root, directory);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative))
    throw new Error("Output must be a separate directory inside this repository");
  fs.mkdirSync(directory, { recursive: true });
}

type Result = {
  isError?: boolean;
  structuredContent?: { result?: unknown };
  content?: { type: string; text?: string }[];
};
type Command = { command: string; params?: Record<string, unknown> };
type Occurrence = { id: number; parent: number; name: string };
type Component = { id: number; name: string; children: number[]; occurrences: Occurrence[] };
type Part = { name: string; id: number; path: number[] };
type Bounds = { min: number[]; max: number[] };
type Properties = { total: { bbox: Bounds }; placement: { world: { position: number[] } } };
type Camera = { target: number[]; yaw: number; pitch: number; distance: number; fov: number };

class SolidCraft {
  child;
  counter = 0;
  pending = new Map<
    number,
    { resolve: (value: unknown) => void; reject: (error: Error) => void }
  >();

  constructor(cli: string) {
    this.child = spawn(
      cli,
      ["mcp", "--headless", "--in", model, "--allow-path", root, "--structured", "--render-gpu"],
      { cwd: root, stdio: ["pipe", "pipe", "inherit"], windowsHide: true },
    );
    const fail = (error: Error) => {
      for (const request of this.pending.values()) request.reject(error);
      this.pending.clear();
    };
    this.child.on("error", fail);
    this.child.on("exit", (code) => fail(new Error(`SolidCraft exited (${code})`)));
    createInterface({ input: this.child.stdout }).on("line", (line) => {
      let reply;
      try {
        reply = JSON.parse(line);
      } catch {
        fail(new Error("Invalid JSON response from SolidCraft"));
        return;
      }
      const request = this.pending.get(reply.id);
      if (!request) return;
      this.pending.delete(reply.id);
      if (reply.error) request.reject(new Error(JSON.stringify(reply.error)));
      else request.resolve(reply.result);
    });
  }

  request(method: string, params: unknown): Promise<unknown> {
    const id = ++this.counter;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`Timed out: ${method}`));
      }, 900_000);
      this.pending.set(id, {
        resolve: (value) => {
          clearTimeout(timer);
          resolve(value);
        },
        reject: (error) => {
          clearTimeout(timer);
          reject(error);
        },
      });
      this.child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
    });
  }

  async start() {
    await this.request("initialize", {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "wheelie-fun-display-cad-images", version: "1" },
    });
    this.child.stdin.write(
      JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n",
    );
  }

  async tool<T = Record<string, unknown>>(name: string, args: Record<string, unknown>): Promise<T> {
    const reply = (await this.request("tools/call", { name, arguments: args })) as Result;
    const text =
      reply.content
        ?.filter((item) => item.type === "text")
        .map((item) => item.text)
        .join("\n") || "";
    if (reply.isError) throw new Error(`${name}: ${text}`);
    const result = reply.structuredContent?.result ?? (text ? JSON.parse(text) : {});
    if (result && typeof result === "object" && "ok" in result && result.ok === false)
      throw new Error(JSON.stringify(result));
    return result as T;
  }

  command<T = Record<string, unknown>>(command: string, params: Record<string, unknown> = {}) {
    return this.tool<T>("execute", { command, params, verbose: false });
  }

  batch(commands: Command[]) {
    return this.tool("batch", { commands, verbose: false });
  }

  stop() {
    this.child.stdin.end();
    this.child.kill();
  }
}

const profiles = [
  { slug: "wfd-164", name: "Gallery - WFD 1.64", module: false },
  { slug: "wfd-206", name: "Gallery - WFD 2.06", module: false },
  { slug: "wfd-241", name: "Gallery - WFD 2.41", module: false },
  { slug: "waveshare-206", name: "Gallery - Waveshare module", module: true },
  { slug: "guition-43", name: "Gallery - GUITION module", module: true },
];
const selected = profiles.filter(
  (profile) => values.only === "all" || values.only === profile.slug,
);
if (!selected.length) throw new Error(`Unknown --only: ${values.only}`);
const originalHash = createHash("sha256").update(fs.readFileSync(model)).digest("hex");
const cad = new SolidCraft(values.cli!);
console.log(`Loading ${path.basename(model)} in an isolated SolidCraft renderer…`);
try {
  await cad.start();
  console.log("Loaded native CAD; rendering assembly views.");
  const inspection = await cad.tool<{ timeline: { error?: string }[] }>("inspect_design", {
    measure: false,
    sketches: false,
    timeline: "summary",
    bodies: false,
  });
  if (inspection.timeline.some((feature) => feature.error))
    throw new Error("Model contains failing features");
  const { components } = await cad.command<{ components: Component[] }>("component.list", {
    compact: true,
  });
  const rootComponent = components.find((component) => component.id === 0)!;
  const occurrences = new Map(
    components.flatMap((component) =>
      component.occurrences.map(
        (occurrence) => [occurrence.id, { ...occurrence, component }] as const,
      ),
    ),
  );
  const bar = components.find((component) => component.name === "Handlebar reference")!
    .occurrences[0].id;
  const screenshot = async (name: string, camera: Camera, width = 1200, height = 900) => {
    const target = path.join(stage, name);
    await cad.tool("screenshot", {
      source: "model",
      width,
      height,
      grid: false,
      axes: false,
      camera,
      path: target,
    });
    fs.copyFileSync(target, path.join(output, name));
    console.log(`Rendered ${name}`);
  };
  const barProperties = await cad.command<Properties>("occurrence.properties", {
    occurrence: bar,
    descendants: false,
  });
  const barBox = barProperties.total.bbox;
  const galleryCenter = (barBox.min[0] + barBox.max[0]) / 2;
  await screenshot(
    "gallery-overview.png",
    {
      target: [galleryCenter, 0, -5],
      yaw: 0.15,
      pitch: 0.7,
      distance: (barBox.max[0] - barBox.min[0]) * 1.04,
      fov: 0.45,
    },
    2000,
    800,
  );

  for (const profile of selected) {
    const assembly = components.find((component) => component.name === profile.name);
    if (!assembly || assembly.occurrences.length !== 1)
      throw new Error(`Missing/ambiguous assembly: ${profile.name}`);
    const parent = assembly.occurrences[0].id;
    const parts: Part[] = assembly.children.map((id) => {
      const occurrence = occurrences.get(id);
      if (!occurrence) throw new Error(`Missing occurrence: ${id}`);
      return { id, name: occurrence.component.name, path: [parent, id] };
    });
    const housing = parts.find((part) => /housing CNC$|module case$/.test(part.name));
    const grommet = parts.find((part) => /grommet/i.test(part.name));
    if (
      !housing ||
      !grommet ||
      !parts.some((part) => part.name === "Upper saddle") ||
      !parts.some((part) => part.name === "Lower clamp cap")
    )
      throw new Error(`Incomplete assembly: ${profile.name}`);
    const hidden = (part: Part) =>
      /housing PRINT$|PCB3/.test(part.name) ||
      (!profile.module && /heat-set insert/.test(part.name));
    const display = (part: Part) =>
      /display reference|OEM cover|cover glass|module frame reference/.test(part.name);
    const assembled = parts.filter((part) => !hidden(part));
    const mechanical = assembled.filter((part) => !display(part));
    const show = async (visible: Part[], showBar = false) => {
      await cad.batch([
        { command: "explode.show", params: { view: "none" } },
        { command: "browser.visibility", params: { folder: "bodies", visible: true } },
        {
          command: "browser.visibility",
          params: { paths: rootComponent.children.map((id) => [id]), visible: false },
        },
        { command: "browser.visibility", params: { paths: [[parent]], visible: true } },
        {
          command: "browser.visibility",
          params: { paths: parts.map((part) => part.path), visible: false },
        },
        {
          command: "browser.visibility",
          params: { paths: visible.map((part) => part.path), visible: true },
        },
        ...(showBar
          ? [{ command: "browser.visibility", params: { paths: [[bar]], visible: true } }]
          : []),
      ]);
    };
    const properties = await cad.command<Properties>("occurrence.properties", {
      occurrence: housing.id,
      descendants: false,
    });
    const box = properties.total.bbox;
    const width = box.max[0] - box.min[0],
      height = box.max[1] - box.min[1];
    const x = (box.min[0] + box.max[0]) / 2;
    await show(assembled, true);
    await screenshot(`${profile.slug}-mounted.png`, {
      target: [x, 0, -7],
      yaw: 0.7,
      pitch: 0.7,
      distance: Math.max(width, height) * 2.3 + 20,
      fov: 0.6,
    });
    await show(mechanical);
    await screenshot(`${profile.slug}-interior.png`, {
      target: [x, 0, 3],
      yaw: 0.7,
      pitch: 1,
      distance: Math.max(width, height) * 2 + 10,
      fov: 0.6,
    });
    await show(mechanical.filter((part) => /Upper saddle|Lower clamp cap|M4x12/.test(part.name)));
    await screenshot(`${profile.slug}-clamp.png`, {
      target: [x, 0, -19.5],
      yaw: 0.7,
      pitch: -0.55,
      distance: 115,
      fov: 0.6,
    });
    await show([grommet]);
    const rubber = (
      await cad.command<Properties>("occurrence.properties", {
        occurrence: grommet.id,
        descendants: false,
      })
    ).total.bbox;
    await screenshot(
      `${profile.slug}-grommet.png`,
      {
        target: rubber.min.map((value, axis) => (value + rubber.max[axis]) / 2),
        yaw: 0.7,
        pitch: 0.7,
        distance: 26,
        fov: 0.6,
      },
      900,
      900,
    );
    await show(mechanical);
    const moves = mechanical.map((part) => ({
      occurrence: part.id,
      translate: [
        0,
        0,
        part.id === housing.id
          ? 18
          : part.id === grommet.id
            ? 36
            : part.name === "Lower clamp cap"
              ? -14
              : /M4x12/.test(part.name)
                ? -28
                : /M3x6/.test(part.name)
                  ? -18
                  : /M2/.test(part.name)
                    ? -10
                    : /heat-set insert/.test(part.name)
                      ? 8
                      : 0,
      ],
    }));
    await cad.command("explode.create", { name: profile.slug, moves });
    const camera = {
      target: [x, 0, -8],
      yaw: 0.7,
      pitch: 0.65,
      distance: Math.max(width * 3, 210),
      fov: 0.6,
    };
    await cad.command("explode.show", { view: profile.slug });
    await screenshot(`${profile.slug}-exploded.png`, camera, 900, 1000);
    await cad.command("explode.show", { view: "none" });
    if (!values["no-animation"]) {
      console.log(`Rendering ${profile.slug} assembly animation (${frames} frames)…`);
      const name = `${profile.slug}-assembly.gif`;
      const result = await cad.command<{ frames: number }>("motion.export_animation", {
        view: profile.slug,
        back: true,
        path: path.join(stage, name),
        samples: frames,
        width: 640,
        height: 720,
        fps: 12,
        grid: false,
        axes: false,
        camera,
      });
      if (result.frames !== frames) throw new Error(`Incomplete animation: ${profile.slug}`);
      fs.copyFileSync(path.join(stage, name), path.join(output, name));
    }
    await cad.command("explode.delete", { view: profile.slug });
  }
} finally {
  cad.stop();
}
const finalHash = createHash("sha256").update(fs.readFileSync(model)).digest("hex");
if (finalHash !== originalHash) throw new Error("CAD source changed during image generation");
console.log("Finished CAD images; native source unchanged.");
