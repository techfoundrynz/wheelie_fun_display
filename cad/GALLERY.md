# Assembly gallery

Open `wheelie-fun-display.sc` and use the saved `Gallery overview` view. From left to right, the stations are WFD 1.64, WFD 2.06, WFD 2.41, Waveshare 2.06 module and GUITION 4.3 module.

Each station is a grounded parent assembly. Its children use the original part definitions at their local datums; shared clamps, hardware and PCB references are component occurrences, not duplicate modeling histories. Editing a shared component updates every station.

Within each WFD size, PRINT and CNC also share the shell feature history. The CNC component owns the `Shared` features; a live timeline copy transfers the unmounted shell to PRINT before the final mounting cuts. Edit shared shell features for changes that should reach both variants, and edit the final PRINT/CNC branches for manufacturing-specific mounting changes. Different display sizes retain their own shell histories and independent display parameters.

## Layout parameters

| Parameter | Purpose | Default |
| --- | --- | --- |
| `Gallery_Gap` | Clear distance between neighboring housing outlines | 35 mm |
| `Gallery_EndMargin` | Bar extension beyond the first and last housing | 30 mm |
| `Gallery_Width*` | Derived envelope widths from the panel/module dimensions | Calculated |
| `Gallery_X*` | Derived station centers along the bar's X axis | Calculated |
| `Gallery_RequiredBarLength` | Sum of widths, four gaps and two end margins | 494.55 mm |
| `Reference_HandlebarLength` | Follows `Gallery_RequiredBarLength` | Calculated |

The first station starts after `Reference_HandlebarStartX + Gallery_EndMargin`. Later centers use half the previous and current envelope widths plus `Gallery_Gap`. These are visualization parameters; they do not change the manufactured part dimensions or the 0.1 mm display clearance.

## Inspecting and switching parts

- Isolate the desired `Gallery - …` assembly for a close view. Saved inspection views exist for each WFD size and both module cases.
- CNC is visible in each WFD station. To inspect PRINT, hide CNC and show PRINT in that same station; show the four insert occurrences for PRINT. Keep only one housing alternative visible per station.
- WFD PCB references are hidden for the overview. Show the PCB occurrence inside the selected station to inspect the electronics envelope.
- For interiors, hide the WFD glass and mask, or the module's nominal frame/cover and separate glass. Named views change only the camera, not visibility.
- Restore all five station parents and `Gallery overview` when finished.

Saved cameras have numeric targets. After changing spacing or envelope widths, update the inspection cameras to the new `Gallery_X*` positions and fit the overview again.

Export the intended component in its local coordinate frame for manufacturing. Whole-assembly exports include the gallery translations and repeated shared parts; they are assembly references rather than individual manufacturing files.
