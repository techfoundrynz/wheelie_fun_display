import { assert, test } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { prepareDownloads } from "./assets.ts";

test("CAD downloads publish the native model and images and remove retired assets", () => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "wfd-downloads-"));
  try {
    const source = path.join(temp, "source");
    const output = path.join(temp, "output");
    for (const directory of ["cad/images", "pcb", "output/cad"]) {
      fs.mkdirSync(path.join(directory.startsWith("output/") ? temp : source, directory), {
        recursive: true,
      });
    }
    fs.writeFileSync(path.join(source, "cad/display.sc"), "native model");
    fs.writeFileSync(path.join(source, "cad/images/mounted.png"), "picture");
    fs.writeFileSync(path.join(source, "cad/MAINTAINING.md"), "private instructions");
    fs.writeFileSync(path.join(source, "cad/display.sc.bak"), "backup");
    fs.writeFileSync(path.join(source, "cad/old.f3d"), "retired source");
    fs.writeFileSync(path.join(output, "cad/retired.step"), "stale output");
    prepareDownloads(source, output);
    assert.strictEqual(
      fs.readFileSync(path.join(output, "cad/display.sc"), "utf8"),
      "native model",
    );
    assert.strictEqual(
      fs.readFileSync(path.join(output, "cad/images/mounted.png"), "utf8"),
      "picture",
    );
    for (const file of ["MAINTAINING.md", "display.sc.bak", "old.f3d", "retired.step"])
      assert.isFalse(fs.existsSync(path.join(output, "cad", file)));
  } finally {
    fs.rmSync(temp, { recursive: true, force: true });
  }
});
