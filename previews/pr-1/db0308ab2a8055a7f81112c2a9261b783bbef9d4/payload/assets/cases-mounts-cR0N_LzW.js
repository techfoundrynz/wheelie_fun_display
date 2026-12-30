var e={source:`cad/README.md`,route:`hardware/cases-mounts`,title:`Display cases and mounts`,group:`Hardware`,description:`Editable SolidCraft design for WFD, Waveshare and GUITION housings, shared clamps and display fit.`,body:`<p>Download the <a href="../../cad/wheelie-fun-display.sc">editable SolidCraft assembly</a> and open it in SolidCraft. The file contains the native sketches, driving expressions, features, components, appearances and embedded reference geometry. It has no external design links. Validated with SolidCraft 0.55.0, commit <code>021f7159</code>, on 5 December 2026.</p>
<p><img src="../../cad/images/gallery-overview.png" alt="Five display assemblies along the handlebar"></p>
<h2 id="included-parts">Included parts<a class="heading-anchor" href="#included-parts" aria-label="Link to Included parts" title="Link to Included parts"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<ul>
<li>Native handlebar reference, upper saddle and lower clamp cap.</li>
<li>Native 1.64-, 2.06- and 2.41-inch WFD housings, each with PRINT and CNC mounting-hole variants.</li>
<li>Native nominal cover glass and visual screen masks for all three displays.</li>
<li>Native shared TPU grommet, with a 3.5 mm bore for the nominal 3.7 mm cable.</li>
<li>Native Waveshare 2.06 module case and GUITION 4.3 module case, including their display shelves/posts, screw access, insert islands and cable clearances.</li>
<li>Native nominal module frames/OEM covers and separate cover-glass references for both module displays, plus their purchased M2/M2.5 screw references.</li>
<li>A separate shared module-case TPU grommet with the original 3.8 mm panel grip. Its sealing bore also follows the nominal 3.7 mm cable.</li>
<li>The supplied PCB3 revision <code>3D_PCB3_2026-12-05.step</code>, imported as 106 closed reference solids and positioned from the PCB ledge parameters.</li>
<li>Shared purchased M3/M4 screw and heat-set-insert references. Inserts are hidden in the default CNC view.</li>
</ul>
<p>The default gallery shows the three WFD CNC panel housings, Waveshare module case and GUITION module case side by side. Each station contains its own occurrences of the shared clamp and mounting hardware. PRINT alternatives remain hidden within their matching WFD station; hide that station's CNC occurrence before showing PRINT. Housing definitions use width along X and height along Y. The four mounting holes retain their square 20 mm pitch for portrait or landscape mounting. See <a href="https://github.com/techfoundrynz/wheelie_fun_display/blob/main/cad/GALLERY.md">gallery controls</a> for spacing, visibility and inspection views.</p>
<p>The module cases reuse the current two-screw, liner-free clamp and square mounting pattern. Their source case geometry was preserved; the old liner/channel design was not reintroduced. Both module cases and all four nominal display-reference bodies, plus the module-case grommet, pass two-way Boolean comparison against their original STEP solids. The source's provisional OEM depths and hardware assumptions remain reference dimensions, not vendor-certified fit.</p>
<h2 id="module-display-cases">Module display cases<a class="heading-anchor" href="#module-display-cases" aria-label="Link to Module display cases" title="Link to Module display cases"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>The Waveshare <strong>module case</strong> is distinct from the WFD <strong>2.06 panel housing</strong>: the former holds the complete Waveshare board/module, while the latter houses the custom PCB and bare panel. Likewise, the GUITION case holds the complete OEM display module.</p>
<p><img src="../../cad/images/guition-43-interior.png" alt="Native GUITION module case, with the OEM cover and glass hidden"></p>
<p><img src="../../cad/images/waveshare-206-interior.png" alt="Native Waveshare module case, with its nominal display frame and glass hidden"></p>
<p>For an interior view, isolate the station and hide its OEM frame/cover and glass. Module cases use the module grommet and the M3 insert references; the WFD CNC variants use their own grommet and hide those inserts. PCB references remain included but hidden in the gallery.</p>
<p>The named views <code>GUITION module interior</code> and <code>Waveshare module interior</code> target their gallery stations. Named views change the camera, not part visibility: isolate the matching station first. The saved default is <code>Gallery overview</code>; the close-up images above retain the same part geometry.</p>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Parameter family</th>
<th>Controls</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>ModuleCase_</code></td>
<td>Shared module-case floor, blind insert roofs/depth, island rounds and exterior chamfers. These are independent of the WFD panel-case floor.</td>
</tr>
<tr>
<td><code>Guition_DisplayWidth</code>, <code>Guition_DisplayHeight</code>, <code>Guition_ClearancePerEdge</code></td>
<td>OEM footprint and per-edge frame clearance; the case outline is derived from these and wall thickness.</td>
</tr>
<tr>
<td><code>Guition_DisplayPitchX</code>, <code>Guition_DisplayPitchY</code>, <code>Guition_DisplaySeatZ</code></td>
<td>Four OEM mounting points and support plane.</td>
</tr>
<tr>
<td><code>Waveshare_DisplayWidth</code>, <code>Waveshare_DisplayHeight</code>, <code>Waveshare_DisplayCornerRadius</code>, <code>Waveshare_ClearancePerEdge</code></td>
<td>Nominal module outline and derived cavity fit; the initial per-edge clearance is 0.1 mm.</td>
</tr>
<tr>
<td><code>Waveshare_DisplayShelfWidth</code>, <code>Waveshare_DisplayShelfDepth</code>, <code>Waveshare_DisplaySeatZ</code></td>
<td>Display support shelves, independent of the lowered electronics floor.</td>
</tr>
<tr>
<td><code>Guition_Reference*</code>, <code>Waveshare_Reference*</code></td>
<td>Nominal cover depth, glass thickness and blind receivers from the original reference models. Verify these against hardware.</td>
</tr>
</tbody>
</table></div>
<p>The parts are organised into native module-case, grommet and module-reference folders.</p>
<h2 id="assembly-views">Assembly views<a class="heading-anchor" href="#assembly-views" aria-label="Link to Assembly views" title="Link to Assembly views"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>These images are rendered from the current native SolidCraft assembly. The exploded views and animations hide cover glass, nominal display frames/covers, the PCB and the handlebar to show the mechanical stack. Display screws approach from underneath. The animation is a fit overview; verify screw engagement, clearances and the assembly sequence against your hardware.</p>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Design</th>
<th>Mounted</th>
<th>Interior</th>
<th>Exploded</th>
<th>Assembly animation</th>
</tr>
</thead>
<tbody>
<tr>
<td>WFD 1.64</td>
<td><a href="../../cad/images/wfd-164-mounted.png">View</a></td>
<td><a href="../../cad/images/wfd-164-interior.png">View</a></td>
<td><a href="../../cad/images/wfd-164-exploded.png">View</a></td>
<td><a href="../../cad/images/wfd-164-assembly.gif">Play</a></td>
</tr>
<tr>
<td>WFD 2.06</td>
<td><a href="../../cad/images/wfd-206-mounted.png">View</a></td>
<td><a href="../../cad/images/wfd-206-interior.png">View</a></td>
<td><a href="../../cad/images/wfd-206-exploded.png">View</a></td>
<td><a href="../../cad/images/wfd-206-assembly.gif">Play</a></td>
</tr>
<tr>
<td>WFD 2.41</td>
<td><a href="../../cad/images/wfd-241-mounted.png">View</a></td>
<td><a href="../../cad/images/wfd-241-interior.png">View</a></td>
<td><a href="../../cad/images/wfd-241-exploded.png">View</a></td>
<td><a href="../../cad/images/wfd-241-assembly.gif">Play</a></td>
</tr>
<tr>
<td>Waveshare 2.06 module</td>
<td><a href="../../cad/images/waveshare-206-mounted.png">View</a></td>
<td><a href="../../cad/images/waveshare-206-interior.png">View</a></td>
<td><a href="../../cad/images/waveshare-206-exploded.png">View</a></td>
<td><a href="../../cad/images/waveshare-206-assembly.gif">Play</a></td>
</tr>
<tr>
<td>GUITION 4.3 module</td>
<td><a href="../../cad/images/guition-43-mounted.png">View</a></td>
<td><a href="../../cad/images/guition-43-interior.png">View</a></td>
<td><a href="../../cad/images/guition-43-exploded.png">View</a></td>
<td><a href="../../cad/images/guition-43-assembly.gif">Play</a></td>
</tr>
</tbody>
</table></div>
<p>The clamp is shared by all five assemblies. See the <a href="../../cad/images/wfd-206-clamp.png">clamp detail</a>, <a href="../../cad/images/wfd-206-grommet.png">WFD grommet</a> and <a href="../../cad/images/waveshare-206-grommet.png">module-case grommet</a>.</p>
<h2 id="parameters">Parameters<a class="heading-anchor" href="#parameters" aria-label="Link to Parameters" title="Link to Parameters"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>Frequently edited inputs are marked as favourites. The parameter list is ordered by subsystem, with inputs before calculated dimensions. Comments identify <code>INPUT</code> and <code>DERIVED</code> values. Replace <code>Display206</code> with <code>Display164</code> or <code>Display241</code> for another display.</p>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Parameter</th>
<th>Controls</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>Clamp_BarDiameter</code>, <code>Clamp_Width</code>, <code>Clamp_SplitGap</code></td>
<td>Bare handlebar diameter, clamp width along X and total mating gap.</td>
</tr>
<tr>
<td><code>MountScrew_Pitch</code>, <code>MountScrew_HeadSeatZ</code></td>
<td>Square housing-hole pitch and M3 head bearing plane.</td>
</tr>
<tr>
<td><code>Display206_ClearancePerEdge</code></td>
<td>Glass/recess clearance <strong>per edge</strong>, currently <strong>0.1 mm</strong>.</td>
</tr>
<tr>
<td><code>Display206_GlassWidth</code>, <code>Display206_GlassHeight</code>, <code>Display206_GlassCornerRadius</code></td>
<td>Nominal glass outline.</td>
</tr>
<tr>
<td><code>Display206_LedgeWidthX</code>, <code>Display206_LedgeWidthY</code>, <code>Display206_LedgeDepth</code></td>
<td>Module support widths and depth below the glass seat.</td>
</tr>
<tr>
<td><code>Display206_ModulePocketCornerRadius</code>, <code>Display206_ModuleOffsetY</code></td>
<td>Module-pocket corner radius and Y offset.</td>
</tr>
<tr>
<td><code>Display206_FPCNotchWidth</code>, <code>Display206_FPCInnerY</code>, <code>Display206_FPCOuterY</code></td>
<td>Width and ends of the glue-lip-only FPC relief. The 2.41-inch version has no FPC relief in the source.</td>
</tr>
<tr>
<td><code>PCB_LedgeZ</code>, <code>PCB_PocketWidth</code>, <code>PCB_PocketHeight</code>, <code>PCB_PocketCornerRadius</code></td>
<td>Shared PCB support and locating-pocket dimensions.</td>
</tr>
<tr>
<td><code>Housing_ComponentFloorZ</code>, <code>Housing_ExteriorChamfer</code></td>
<td>Component-clearance floor and matching upper/lower case chamfers.</td>
</tr>
<tr>
<td><code>Grommet_CableDiameter</code>, <code>Grommet_CableDiametralInterference</code></td>
<td>Nominal cable diameter and diametral TPU interference.</td>
</tr>
</tbody>
</table></div>
<p>The glass bond line remains 0.25 mm. The outer housing chamfers remain 1.5 mm at 45 degrees. The display fit, width/height/radius, ledge widths/depth and available FPC widths were varied in test rebuilds of all three sizes without feature errors, then restored to their saved values.</p>
<p>Unused source-only parameters have been removed from the working model after checking feature, sketch, placement and parameter-expression references. Current parameters, comments, favourites and expressions are embedded in the native <code>.sc</code> model.</p>
<h2 id="timeline-organisation">Timeline organisation<a class="heading-anchor" href="#timeline-organisation" aria-label="Link to Timeline organisation" title="Link to Timeline organisation"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>Feature folders separate the lower clamp, upper saddle, cable grommet, six housing variants and reference geometry. Housing subfolders distinguish blanks, pockets/mounting, edge/FPC finishing and shelf/bevel construction. The construction features remain part of the native history; their cutters must not be deleted just because they are hidden or consumed.</p>
<p>Each WFD size now has one shared shell history, owned by its CNC component. A live body copy branches into the PRINT component before either mounting treatment. PRINT adds four insert pockets; CNC adds four tap drills and cosmetic thread annotations. Edit the <code>Shared</code> features to update both variants. The timeline groups each size into <code>01 Shared shell</code>, <code>02 PRINT</code> and <code>03 CNC</code>, with construction subfolders retained within the shared shell. There is no external file dependency between the branches.</p>
<p>The lower-clamp operations are adjacent to its blank, and the upper clamp's thread annotation follows its clamp-screw bores. The handlebar reference sits beside the other reference geometry. The shoulder rounds remain before the taper, and the root blends remain after the access cuts: their order was needed for the successful native reconstruction. The native file still contains both clamp screws; no hinge prototype is included.</p>
<h2 id="intentional-clamp-changes">Intentional clamp changes<a class="heading-anchor" href="#intentional-clamp-changes" aria-label="Link to Intentional clamp changes" title="Link to Intentional clamp changes"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<ul>
<li>Omit the rubber liner and retaining channel; both halves seat directly on the nominal 22.225 mm handlebar.</li>
<li>Trim the upper saddle's projection out of the mating gap while preserving the original outer taper.</li>
<li>Remove the general upper mounting-perimeter round. Retain the 0.5 mm cable-exit rim rounds and 1 mm pocket-floor rounds in all four orientations.</li>
<li>Retain the original sharp screw-pocket walls and inner head-seat rims. These were checked in Fusion; they did not have fillets.</li>
<li>Apply Aluminum physical material and the black anodized aluminum appearance to the clamp halves and housing variants.</li>
</ul>
<h2 id="geometry-checks-and-limits">Geometry checks and limits<a class="heading-anchor" href="#geometry-checks-and-limits" aria-label="Link to Geometry checks and limits" title="Link to Geometry checks and limits"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>During the initial port, all six native housing exports passed two-way Boolean subtraction against their Fusion source solids within Fusion's Boolean tolerance.</p>
<p>The clamp includes the intentional differences above. A sampled comparison outside those changed regions found a maximum upper-clamp blend deviation of <strong>0.00875 mm</strong>, accepted on 5 December 2026. This is a sampled surface check, not a Boolean identity proof.</p>
<p>At the last review, the model contained <strong>287 features, 61 fully constrained sketches, 60 folders and 206 user parameters</strong>, with no feature/parameter errors or unused user parameters. Every feature belongs to a timeline folder. Shared-feature edits propagate to both PRINT and CNC. Gallery-spacing, display-clearance, screw-pitch, floor-height and cable-diameter rebuild checks passed with their original values restored.</p>
<p>The imported PCB reports corrected face orientation and edge tolerances up to 0.00001558 mm; ten imported capacitor solids also retain tiny-curvature repair warnings. Their bodies are closed, but that does not make them suitable for reliable Boolean operations or exact interference checks. These warnings belong to the PCB reference, not to the native clamps or housings. Physical assembly, print fit, cable sealing and manufactured-part tolerances have not been tested by this CAD rebuild.</p>
<p>The earlier 1.64-inch surface/volume warning is resolved. Four lofted pocket-bevel cutters were replaced with 45-degree tapered extrusions, preserving analytic planar/conical surfaces and the nominal 0.2 mm bevel. Both PRINT and CNC export/import STEP without warnings and pass surface comparison against those exports within 0.001 mm. Both also matched the original Fusion source exports within 0.001 mm without comparison warnings. Width, ledge-depth and display-clearance changes rebuilt successfully, with original values restored, including 0.1 mm clearance per edge. This is a surface-comparison result, not a new independent Fusion Boolean proof.</p>
<p><img src="../../cad/images/wfd-164-interior.png" alt="Repaired 1.64-inch shell with cover glass hidden"></p>
<h2 id="source-and-maintenance">Source and maintenance<a class="heading-anchor" href="#source-and-maintenance" aria-label="Link to Source and maintenance" title="Link to Source and maintenance"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>The <code>.sc</code> file is the authoritative native model. It embeds the PCB and hardware references alongside native parts. Edit its history and parameters in SolidCraft; see <a href="https://github.com/techfoundrynz/wheelie_fun_display/blob/main/cad/MAINTAINING.md">MAINTAINING.md</a> for maintainer instructions. The Fusion reconstruction scripts, source-data dumps, original STEP snapshots and command recipes have been removed.</p>
<p>The image-only <a href="https://github.com/techfoundrynz/wheelie_fun_display/blob/main/scripts/generate_cad_assets.ts">SolidCraft renderer</a> regenerates the assembly pictures and animations from the saved native model. It does not reconstruct or modify the CAD.</p>
<p>Export fresh manufacturing/check files from the current native model when needed. Temporary exports, reports and backups belong under the ignored <code>.cache/</code> directory. SolidCraft backups, lock files and Python caches are ignored. No auxiliary files are required to open the self-contained <code>.sc</code> model.</p>
<p>The project CAD uses the repository's <a href="https://github.com/techfoundrynz/wheelie_fun_display/blob/main/LICENSE">GPL-3.0 license</a>.</p>
`,headings:[{id:`included-parts`,title:`Included parts`,level:2},{id:`module-display-cases`,title:`Module display cases`,level:2},{id:`assembly-views`,title:`Assembly views`,level:2},{id:`parameters`,title:`Parameters`,level:2},{id:`timeline-organisation`,title:`Timeline organisation`,level:2},{id:`intentional-clamp-changes`,title:`Intentional clamp changes`,level:2},{id:`geometry-checks-and-limits`,title:`Geometry checks and limits`,level:2},{id:`source-and-maintenance`,title:`Source and maintenance`,level:2}],search:`Download the editable SolidCraft assembly and open it in SolidCraft. The file contains the native sketches, driving expressions, features, components, appearances and embedded reference geometry. It has no external design links. Validated with SolidCraft 0.55.0, commit 021f7159, on 5 December 2026. Included parts Native handlebar reference, upper saddle and lower clamp cap. Native 1.64-, 2.06- and 2.41-inch WFD housings, each with PRINT and CNC mounting-hole variants. Native nominal cover glass and visual screen masks for all three displays. Native shared TPU grommet, with a 3.5 mm bore for the nominal 3.7 mm cable. Native Waveshare 2.06 module case and GUITION 4.3 module case, including their display shelves/posts, screw access, insert islands and cable clearances. Native nominal module frames/OEM covers and separate cover-glass references for both module displays, plus their purchased M2/M2.5 screw references. A separate shared module-case TPU grommet with the original 3.8 mm panel grip. Its sealing bore also follows the nominal 3.7 mm cable. The supplied PCB3 revision 3D_PCB3_2026-12-05.step, imported as 106 closed reference solids and positioned from the PCB ledge parameters. Shared purchased M3/M4 screw and heat-set-insert references. Inserts are hidden in the default CNC view. The default gallery shows the three WFD CNC panel housings, Waveshare module case and GUITION module case side by side. Each station contains its own occurrences of the shared clamp and mounting hardware. PRINT alternatives remain hidden within their matching WFD station; hide that station's CNC occurrence before showing PRINT. Housing definitions use width along X and height along Y. The four mounting holes retain their square 20 mm pitch for portrait or landscape mounting. See gallery controls for spacing, visibility and inspection views. The module cases reuse the current two-screw, liner-free clamp and square mounting pattern. Their source case geometry was preserved; the old liner/channel design was not reintroduced. Both module cases and all four nominal display-reference bodies, plus the module-case grommet, pass two-way Boolean comparison against their original STEP solids. The source's provisional OEM depths and hardware assumptions remain reference dimensions, not vendor-certified fit. Module display cases The Waveshare module case is distinct from the WFD 2.06 panel housing: the former holds the complete Waveshare board/module, while the latter houses the custom PCB and bare panel. Likewise, the GUITION case holds the complete OEM display module. For an interior view, isolate the station and hide its OEM frame/cover and glass. Module cases use the module grommet and the M3 insert references; the WFD CNC variants use their own grommet and hide those inserts. PCB references remain included but hidden in the gallery. The named views GUITION module interior and Waveshare module interior target their gallery stations. Named views change the camera, not part visibility: isolate the matching station first. The saved default is Gallery overview; the close-up images above retain the same part geometry. Parameter family Controls ModuleCase_ Shared module-case floor, blind insert roofs/depth, island rounds and exterior chamfers. These are independent of the WFD panel-case floor. Guition_DisplayWidth, Guition_DisplayHeight, Guition_ClearancePerEdge OEM footprint and per-edge frame clearance; the case outline is derived from these and wall thickness. Guition_DisplayPitchX, Guition_DisplayPitchY, Guition_DisplaySeatZ Four OEM mounting points and support plane. Waveshare_DisplayWidth, Waveshare_DisplayHeight, Waveshare_DisplayCornerRadius, Waveshare_ClearancePerEdge Nominal module outline and derived cavity fit; the initial per-edge clearance is 0.1 mm. Waveshare_DisplayShelfWidth, Waveshare_DisplayShelfDepth, Waveshare_DisplaySeatZ Display support shelves, independent of the lowered electronics floor. Guition_Reference*, Waveshare_Reference* Nominal cover depth, glass thickness and blind receivers from the original reference models. Verify these against hardware. The parts are organised into native module-case, grommet and module-reference folders. Assembly views These images are rendered from the current native SolidCraft assembly. The exploded views and animations hide cover glass, nominal display frames/covers, the PCB and the handlebar to show the mechanical stack. Display screws approach from underneath. The animation is a fit overview; verify screw engagement, clearances and the assembly sequence against your hardware. Design Mounted Interior Exploded Assembly animation WFD 1.64 View View View Play WFD 2.06 View View View Play WFD 2.41 View View View Play Waveshare 2.06 module View View View Play GUITION 4.3 module View View View Play The clamp is shared by all five assemblies. See the clamp detail, WFD grommet and module-case grommet. Parameters Frequently edited inputs are marked as favourites. The parameter list is ordered by subsystem, with inputs before calculated dimensions. Comments identify INPUT and DERIVED values. Replace Display206 with Display164 or Display241 for another display. Parameter Controls Clamp_BarDiameter, Clamp_Width, Clamp_SplitGap Bare handlebar diameter, clamp width along X and total mating gap. MountScrew_Pitch, MountScrew_HeadSeatZ Square housing-hole pitch and M3 head bearing plane. Display206_ClearancePerEdge Glass/recess clearance per edge, currently 0.1 mm. Display206_GlassWidth, Display206_GlassHeight, Display206_GlassCornerRadius Nominal glass outline. Display206_LedgeWidthX, Display206_LedgeWidthY, Display206_LedgeDepth Module support widths and depth below the glass seat. Display206_ModulePocketCornerRadius, Display206_ModuleOffsetY Module-pocket corner radius and Y offset. Display206_FPCNotchWidth, Display206_FPCInnerY, Display206_FPCOuterY Width and ends of the glue-lip-only FPC relief. The 2.41-inch version has no FPC relief in the source. PCB_LedgeZ, PCB_PocketWidth, PCB_PocketHeight, PCB_PocketCornerRadius Shared PCB support and locating-pocket dimensions. Housing_ComponentFloorZ, Housing_ExteriorChamfer Component-clearance floor and matching upper/lower case chamfers. Grommet_CableDiameter, Grommet_CableDiametralInterference Nominal cable diameter and diametral TPU interference. The glass bond line remains 0.25 mm. The outer housing chamfers remain 1.5 mm at 45 degrees. The display fit, width/height/radius, ledge widths/depth and available FPC widths were varied in test rebuilds of all three sizes without feature errors, then restored to their saved values. Unused source-only parameters have been removed from the working model after checking feature, sketch, placement and parameter-expression references. Current parameters, comments, favourites and expressions are embedded in the native .sc model. Timeline organisation Feature folders separate the lower clamp, upper saddle, cable grommet, six housing variants and reference geometry. Housing su`};export{e as default};