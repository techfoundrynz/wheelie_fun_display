# Display cases and mounts

Download the [editable SolidCraft assembly](wheelie-fun-display.sc) and open it in SolidCraft. The file contains the native sketches, driving expressions, features, components, appearances and embedded reference geometry. It has no external design links. Validated with SolidCraft 0.55.0, commit `021f7159`, on 5 December 2026.

![Five display assemblies along the handlebar](images/gallery-overview.png)

## Included parts

- Native handlebar reference, upper saddle and lower clamp cap.
- Native 1.64-, 2.06- and 2.41-inch WFD housings, each with PRINT and CNC mounting-hole variants.
- Native nominal cover glass and visual screen masks for all three displays.
- Native shared TPU grommet, with a 3.5 mm bore for the nominal 3.7 mm cable.
- Native Waveshare 2.06 module case and GUITION 4.3 module case, including their display shelves/posts, screw access, insert islands and cable clearances.
- Native nominal module frames/OEM covers and separate cover-glass references for both module displays, plus their purchased M2/M2.5 screw references.
- A separate shared module-case TPU grommet with the original 3.8 mm panel grip. Its sealing bore also follows the nominal 3.7 mm cable.
- The supplied PCB3 revision `3D_PCB3_2026-12-05.step`, imported as 106 closed reference solids and positioned from the PCB ledge parameters.
- Shared purchased M3/M4 screw and heat-set-insert references. Inserts are hidden in the default CNC view.

The default gallery shows the three WFD CNC panel housings, Waveshare module case and GUITION module case side by side. Each station contains its own occurrences of the shared clamp and mounting hardware. PRINT alternatives remain hidden within their matching WFD station; hide that station's CNC occurrence before showing PRINT. Housing definitions use width along X and height along Y. The four mounting holes retain their square 20 mm pitch for portrait or landscape mounting. See [gallery controls](GALLERY.md) for spacing, visibility and inspection views.

The module cases reuse the current two-screw, liner-free clamp and square mounting pattern. Their source case geometry was preserved; the old liner/channel design was not reintroduced. Both module cases and all four nominal display-reference bodies, plus the module-case grommet, pass two-way Boolean comparison against their original STEP solids. The source's provisional OEM depths and hardware assumptions remain reference dimensions, not vendor-certified fit.

## Module display cases

The Waveshare **module case** is distinct from the WFD **2.06 panel housing**: the former holds the complete Waveshare board/module, while the latter houses the custom PCB and bare panel. Likewise, the GUITION case holds the complete OEM display module.

![Native GUITION module case, with the OEM cover and glass hidden](images/guition-43-interior.png)

![Native Waveshare module case, with its nominal display frame and glass hidden](images/waveshare-206-interior.png)

For an interior view, isolate the station and hide its OEM frame/cover and glass. Module cases use the module grommet and the M3 insert references; the WFD CNC variants use their own grommet and hide those inserts. PCB references remain included but hidden in the gallery.

The named views `GUITION module interior` and `Waveshare module interior` target their gallery stations. Named views change the camera, not part visibility: isolate the matching station first. The saved default is `Gallery overview`; the close-up images above retain the same part geometry.

| Parameter family | Controls |
| --- | --- |
| `ModuleCase_` | Shared module-case floor, blind insert roofs/depth, island rounds and exterior chamfers. These are independent of the WFD panel-case floor. |
| `Guition_DisplayWidth`, `Guition_DisplayHeight`, `Guition_ClearancePerEdge` | OEM footprint and per-edge frame clearance; the case outline is derived from these and wall thickness. |
| `Guition_DisplayPitchX`, `Guition_DisplayPitchY`, `Guition_DisplaySeatZ` | Four OEM mounting points and support plane. |
| `Waveshare_DisplayWidth`, `Waveshare_DisplayHeight`, `Waveshare_DisplayCornerRadius`, `Waveshare_ClearancePerEdge` | Nominal module outline and derived cavity fit; the initial per-edge clearance is 0.1 mm. |
| `Waveshare_DisplayShelfWidth`, `Waveshare_DisplayShelfDepth`, `Waveshare_DisplaySeatZ` | Display support shelves, independent of the lowered electronics floor. |
| `Guition_Reference*`, `Waveshare_Reference*` | Nominal cover depth, glass thickness and blind receivers from the original reference models. Verify these against hardware. |

The parts are organised into native module-case, grommet and module-reference folders.

## Assembly views

These images are rendered from the current native SolidCraft assembly. The exploded views and animations hide cover glass, nominal display frames/covers, the PCB and the handlebar to show the mechanical stack. Display screws approach from underneath. The animation is a fit overview; verify screw engagement, clearances and the assembly sequence against your hardware.

| Design | Mounted | Interior | Exploded | Assembly animation |
| --- | --- | --- | --- | --- |
| WFD 1.64 | [View](images/wfd-164-mounted.png) | [View](images/wfd-164-interior.png) | [View](images/wfd-164-exploded.png) | [Play](images/wfd-164-assembly.gif) |
| WFD 2.06 | [View](images/wfd-206-mounted.png) | [View](images/wfd-206-interior.png) | [View](images/wfd-206-exploded.png) | [Play](images/wfd-206-assembly.gif) |
| WFD 2.41 | [View](images/wfd-241-mounted.png) | [View](images/wfd-241-interior.png) | [View](images/wfd-241-exploded.png) | [Play](images/wfd-241-assembly.gif) |
| Waveshare 2.06 module | [View](images/waveshare-206-mounted.png) | [View](images/waveshare-206-interior.png) | [View](images/waveshare-206-exploded.png) | [Play](images/waveshare-206-assembly.gif) |
| GUITION 4.3 module | [View](images/guition-43-mounted.png) | [View](images/guition-43-interior.png) | [View](images/guition-43-exploded.png) | [Play](images/guition-43-assembly.gif) |

The clamp is shared by all five assemblies. See the [clamp detail](images/wfd-206-clamp.png), [WFD grommet](images/wfd-206-grommet.png) and [module-case grommet](images/waveshare-206-grommet.png).

## Parameters

Frequently edited inputs are marked as favourites. The parameter list is ordered by subsystem, with inputs before calculated dimensions. Comments identify `INPUT` and `DERIVED` values. Replace `Display206` with `Display164` or `Display241` for another display.

| Parameter | Controls |
| --- | --- |
| `Clamp_BarDiameter`, `Clamp_Width`, `Clamp_SplitGap` | Bare handlebar diameter, clamp width along X and total mating gap. |
| `MountScrew_Pitch`, `MountScrew_HeadSeatZ` | Square housing-hole pitch and M3 head bearing plane. |
| `Display206_ClearancePerEdge` | Glass/recess clearance **per edge**, currently **0.1 mm**. |
| `Display206_GlassWidth`, `Display206_GlassHeight`, `Display206_GlassCornerRadius` | Nominal glass outline. |
| `Display206_LedgeWidthX`, `Display206_LedgeWidthY`, `Display206_LedgeDepth` | Module support widths and depth below the glass seat. |
| `Display206_ModulePocketCornerRadius`, `Display206_ModuleOffsetY` | Module-pocket corner radius and Y offset. |
| `Display206_FPCNotchWidth`, `Display206_FPCInnerY`, `Display206_FPCOuterY` | Width and ends of the glue-lip-only FPC relief. The 2.41-inch version has no FPC relief in the source. |
| `PCB_LedgeZ`, `PCB_PocketWidth`, `PCB_PocketHeight`, `PCB_PocketCornerRadius` | Shared PCB support and locating-pocket dimensions. |
| `Housing_ComponentFloorZ`, `Housing_ExteriorChamfer` | Component-clearance floor and matching upper/lower case chamfers. |
| `Grommet_CableDiameter`, `Grommet_CableDiametralInterference` | Nominal cable diameter and diametral TPU interference. |

The glass bond line remains 0.25 mm. The outer housing chamfers remain 1.5 mm at 45 degrees. The display fit, width/height/radius, ledge widths/depth and available FPC widths were varied in test rebuilds of all three sizes without feature errors, then restored to their saved values.

Unused source-only parameters have been removed from the working model after checking feature, sketch, placement and parameter-expression references. Current parameters, comments, favourites and expressions are embedded in the native `.sc` model.

## Timeline organisation

Feature folders separate the lower clamp, upper saddle, cable grommet, six housing variants and reference geometry. Housing subfolders distinguish blanks, pockets/mounting, edge/FPC finishing and shelf/bevel construction. The construction features remain part of the native history; their cutters must not be deleted just because they are hidden or consumed.

Each WFD size now has one shared shell history, owned by its CNC component. A live body copy branches into the PRINT component before either mounting treatment. PRINT adds four insert pockets; CNC adds four tap drills and cosmetic thread annotations. Edit the `Shared` features to update both variants. The timeline groups each size into `01 Shared shell`, `02 PRINT` and `03 CNC`, with construction subfolders retained within the shared shell. There is no external file dependency between the branches.

The lower-clamp operations are adjacent to its blank, and the upper clamp's thread annotation follows its clamp-screw bores. The handlebar reference sits beside the other reference geometry. The shoulder rounds remain before the taper, and the root blends remain after the access cuts: their order was needed for the successful native reconstruction. The native file still contains both clamp screws; no hinge prototype is included.

## Intentional clamp changes

- Omit the rubber liner and retaining channel; both halves seat directly on the nominal 22.225 mm handlebar.
- Trim the upper saddle's projection out of the mating gap while preserving the original outer taper.
- Remove the general upper mounting-perimeter round. Retain the 0.5 mm cable-exit rim rounds and 1 mm pocket-floor rounds in all four orientations.
- Retain the original sharp screw-pocket walls and inner head-seat rims. These were checked in Fusion; they did not have fillets.
- Apply Aluminum physical material and the black anodized aluminum appearance to the clamp halves and housing variants.

## Geometry checks and limits

During the initial port, all six native housing exports passed two-way Boolean subtraction against their Fusion source solids within Fusion's Boolean tolerance.

The clamp includes the intentional differences above. A sampled comparison outside those changed regions found a maximum upper-clamp blend deviation of **0.00875 mm**, accepted on 5 December 2026. This is a sampled surface check, not a Boolean identity proof.

At the last review, the model contained **287 features, 61 fully constrained sketches, 60 folders and 206 user parameters**, with no feature/parameter errors or unused user parameters. Every feature belongs to a timeline folder. Shared-feature edits propagate to both PRINT and CNC. Gallery-spacing, display-clearance, screw-pitch, floor-height and cable-diameter rebuild checks passed with their original values restored.

The imported PCB reports corrected face orientation and edge tolerances up to 0.00001558 mm; ten imported capacitor solids also retain tiny-curvature repair warnings. Their bodies are closed, but that does not make them suitable for reliable Boolean operations or exact interference checks. These warnings belong to the PCB reference, not to the native clamps or housings. Physical assembly, print fit, cable sealing and manufactured-part tolerances have not been tested by this CAD rebuild.

The earlier 1.64-inch surface/volume warning is resolved. Four lofted pocket-bevel cutters were replaced with 45-degree tapered extrusions, preserving analytic planar/conical surfaces and the nominal 0.2 mm bevel. Both PRINT and CNC export/import STEP without warnings and pass surface comparison against those exports within 0.001 mm. Both also matched the original Fusion source exports within 0.001 mm without comparison warnings. Width, ledge-depth and display-clearance changes rebuilt successfully, with original values restored, including 0.1 mm clearance per edge. This is a surface-comparison result, not a new independent Fusion Boolean proof.

![Repaired 1.64-inch shell with cover glass hidden](images/wfd-164-interior.png)

## Source and maintenance

The `.sc` file is the authoritative native model. It embeds the PCB and hardware references alongside native parts. Edit its history and parameters in SolidCraft; see [MAINTAINING.md](MAINTAINING.md) for maintainer instructions. The Fusion reconstruction scripts, source-data dumps, original STEP snapshots and command recipes have been removed.

The image-only [SolidCraft renderer](../scripts/generate_cad_assets.ts) regenerates the assembly pictures and animations from the saved native model. It does not reconstruct or modify the CAD.

Export fresh manufacturing/check files from the current native model when needed. Temporary exports, reports and backups belong under the ignored `.cache/` directory. SolidCraft backups, lock files and Python caches are ignored. No auxiliary files are required to open the self-contained `.sc` model.

The project CAD uses the repository's [GPL-3.0 license](../LICENSE).
