# Maintaining the native SolidCraft model

The authoritative source is `wheelie-fun-display.sc`. It contains editable history, parameters, materials, appearances and embedded PCB/hardware references. The Fusion-port reconstruction scripts and generated command recipes are retired. Edit the native model directly.

## Before editing

Read this folder's README and GALLERY.md, then inspect the connected design. Preserve unsaved user changes. Make a backup under the repository's ignored `.cache/` directory and take a SolidCraft checkpoint before risky edits. Use the SolidCraft MCP modeling/editing guidance. If MCP requires a permitted scratch location, save there, copy the finished file into this folder and verify the copy's SHA256.

## Design relationships

- All gallery stations use occurrences of the same upper saddle and lower clamp components. Edit those definitions to update every station.
- Each WFD size's CNC component owns its shared shell history. A live body copy transfers the unmounted shell to PRINT before the mounting cuts. Keep the PRINT insert pockets and CNC tap drills/cosmetic threads after that branch. Keep component/occurrence identities and the expression-driven gallery placements.
- Preserve the independent display dimensions, 0.1 mm clearance per edge, ledge widths/depth and glue-lip-only FPC relief. The 2.41-inch source has no FPC relief. Keep the liner/channel absent, both clamp screws, the 1.5 mm outer housing chamfers and the cable-safe rim rounds.
- Preserve construction dependencies and consecutive timeline folders. Shoulder rounds precede the upper-clamp taper; root blends follow its access cuts. Hidden or consumed cutters are still history dependencies.
- The 1.64-inch pocket bevels use clipped 45-degree tapered extrusions from their lower rounded-rectangle profiles. Keep their analytic plane/cone construction; the former two-profile loft cutters caused a surface/STEP warning.
- Assign Aluminum physical material and `Aluminum - Anodized Black` appearance to clamps/cases. Nominal OEM covers, glass, screw lengths and PCB imports are references, with the limits recorded in the README. Keep PCB imports embedded (`link: false`); align board centre/underside using the PCB placement parameters, without scaling.

## Checks and delivery

Inspect every feature error, parameter error and sketch's degrees of freedom. Preserve fully constrained sketches and descriptive timeline groups. For shared-shell edits, verify propagation into both PRINT and CNC; for clamp edits, verify every station. Vary the affected dimensions, then restore their exact original expressions. Gallery spacing, mounting pitch and PCB-height checks must exercise original and copied occurrences.

Export affected solids to a permitted scratch directory for surface/STEP round-trip comparisons. Original Fusion/STEP snapshots are not retained in this folder; use an independently supplied reference when a new source-identity check is needed. A genuine Boolean identity claim requires successful empty differences in both directions, separate from a sampled surface match. If Fusion is used as the independent checker, use an unsaved temporary document and preserve the user's source design. Retain the accepted clamp blend deviation and imported-PCB warning limitations.

Confirm `component.links` is empty. Save the final `.sc` model and verify the repository copy matches. Report the checks performed and any remaining limitations. Keep temporary reports, exports and model snapshots under the ignored `.cache/` directory. Let SolidCraft manage its active lock file.

## Images and inspection

Render updated documentation images from the repository root with Node.js 24+ and the SolidCraft CLI matching the model's build:

```sh
node scripts/generate_cad_assets.ts --cli "C:/Tools/SolidCraft/solidcraft-cli.exe"
```

Alternatively, put `solidcraft-cli` on PATH or set `SOLIDCRAFT_CLI`. The renderer opens the saved `cad/wheelie-fun-display.sc` in an isolated headless process. It never saves CAD changes or changes the open app. It discovers gallery assemblies and shared parts by name and fails if the expected structure is missing. Save intentional CAD edits before regenerating images.

The output is `cad/images/`: one gallery overview, plus mounted, interior, clamp, grommet, exploded PNGs and an assembly GIF for each of the five designs. Intermediate files stay in `.cache/cad-assets/`. The GIFs are real SolidCraft exploded-view renders, with glass, display envelopes, PCB and handlebar hidden. Grommets lift out through the case interior; M2/M2.5 display screws and mounting/clamp screws separate downwards. Frames show assembled → exploded → assembled with fixed cameras and preserved appearances.

Use `--only wfd-164`, `wfd-206`, `wfd-241`, `waveshare-206` or `guition-43` for a partial refresh, `--no-animation` for a quick still-image pass, and `--frames 41` for a longer animation (odd numbers from 5 through 101). The default is 25 frames at 12 fps. Check the mounted and exploded images and the middle animation frame for clipping, reference visibility and correct screw direction. Keep these images with the native model so the help-site build can publish them. They are separate from CI-generated Slint simulator screenshots.

Saved views change cameras, not visibility. Isolate a station and hide its glass/mask or nominal OEM cover to capture interiors. Restore the five-station assembled gallery and `Gallery overview` afterwards. Saved camera targets are numeric: refresh them if the `Gallery_X*` station positions change. Images use grid/axes off. See GALLERY.md for variant visibility and local-coordinate manufacturing exports.

The help site publishes the CAD guide, native `.sc` download and `cad/images/`. These maintainer instructions and temporary `.cache/` outputs are not copied into the site artifact.
