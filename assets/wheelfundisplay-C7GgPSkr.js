var e={source:`docs/hardware-wheelfundisplay.md`,route:`hardware/wheelfundisplay`,title:`WFD 1.64 / 2.06 / 2.41-inch`,group:`Hardware`,description:`Custom WFD PCB, three panel sizes, firmware profiles, native housings and shared handlebar clamp.`,body:`<p>Wheelie Fun Display uses a custom carrier PCB (WFB_DISP PCB3) with an <strong>ESP32-S31-WROOM-1-N16R16V</strong> module, 16 MB flash, 16 MB octal PSRAM, a 30-pin display FPC, an on-board CAN transceiver, a 5 V to 3.3 V regulator and native USB. Three panel sizes share the board wiring, with separate firmware profiles and native housings.</p>
<p>These profiles are not in <code>default_envs</code> yet and have no release image or browser-installer entry. The measured PCB performance below concerns the 2.06-inch configuration; the other panels still need their own hardware checks. ESP-IDF 6.1 treats the ESP32-S31 as a bring-up target, and the module datasheet is preliminary (v0.5).</p>
<h2 id="choose-the-screen-size">Choose the screen size<a class="heading-anchor" href="#choose-the-screen-size" aria-label="Link to Choose the screen size" title="Link to Choose the screen size"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Panel</th>
<th>Native resolution</th>
<th>Panel / touch controller</th>
<th>PlatformIO environment</th>
<th>Column offset</th>
</tr>
</thead>
<tbody>
<tr>
<td>WFD 1.64</td>
<td>280 × 456</td>
<td>CO5300 / FT3168</td>
<td><code>wheelfundisplay_164</code></td>
<td>20 pixels</td>
</tr>
<tr>
<td>WFD 2.06</td>
<td>410 × 502</td>
<td>CO5300 / FT3168</td>
<td><code>wheelfundisplay_206</code></td>
<td>22 pixels</td>
</tr>
<tr>
<td>WFD 2.41</td>
<td>450 × 600</td>
<td>RM690B0 / FT6336U</td>
<td><code>wheelfundisplay_241</code></td>
<td>16 pixels</td>
</tr>
</tbody>
</table></div>
<p>Select the environment for the fitted panel. The 2.41-inch panel uses a different controller. The 1.64-inch corner-safe insets are provisional and need checking on hardware. <a href="https://github.com/techfoundrynz/wheelie_fun_display/blob/main/platformio.ini">PlatformIO configuration</a> is the source of truth for dimensions, pins and supported release targets.</p>
<h3 id="wfd-164">WFD 1.64</h3>
<p><img src="../../cad/images/wfd-164-mounted.png" alt="WFD 1.64-inch housing and shared handlebar clamp"></p>
<p>The compact panel has a dedicated housing and glue-lip FPC relief. See its <a href="../../cad/images/wfd-164-interior.png">interior</a>, <a href="../../cad/images/wfd-164-exploded.png">exploded view</a> and <a href="../../cad/images/wfd-164-assembly.gif">assembly animation</a>.</p>
<h3 id="wfd-206">WFD 2.06</h3>
<p><img src="../../cad/images/wfd-206-mounted.png" alt="WFD 2.06-inch housing and shared handlebar clamp"></p>
<p>This configuration uses the custom carrier and bare 2.06-inch panel. The complete <a href="../waveshare-206/">Waveshare ESP32-S3 module</a> has its own firmware environment and module case. See the WFD <a href="../../cad/images/wfd-206-interior.png">interior</a>, <a href="../../cad/images/wfd-206-exploded.png">exploded view</a> and <a href="../../cad/images/wfd-206-assembly.gif">assembly animation</a>.</p>
<h3 id="wfd-241">WFD 2.41</h3>
<p><img src="../../cad/images/wfd-241-mounted.png" alt="WFD 2.41-inch housing and shared handlebar clamp"></p>
<p>The larger panel has a dedicated housing and a square-cornered active area. Its current housing has no FPC relief. See its <a href="../../cad/images/wfd-241-interior.png">interior</a>, <a href="../../cad/images/wfd-241-exploded.png">exploded view</a> and <a href="../../cad/images/wfd-241-assembly.gif">assembly animation</a>.</p>
<h2 id="case-glass-fit-and-mounting">Case, glass fit and mounting<a class="heading-anchor" href="#case-glass-fit-and-mounting" aria-label="Link to Case, glass fit and mounting" title="Link to Case, glass fit and mounting"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>Download the <a href="../../cad/wheelie-fun-display.sc">shared editable SolidCraft assembly</a> or open the <a href="../cases-mounts/">cases and mounts guide</a>. Each WFD size includes PRINT and CNC variants sharing the same shell history. The two clamp halves are shared across every assembly.</p>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Panel</th>
<th>Nominal glass width × height</th>
<th>Glass corner radius</th>
</tr>
</thead>
<tbody>
<tr>
<td>WFD 1.64</td>
<td>26.74 × 41.62 mm</td>
<td>2.5 mm</td>
</tr>
<tr>
<td>WFD 2.06</td>
<td>37.79 × 46.59 mm</td>
<td>10.5 mm</td>
</tr>
<tr>
<td>WFD 2.41</td>
<td>44.72 × 61.56 mm</td>
<td>1 mm</td>
</tr>
</tbody>
</table></div>
<p>These are the native model's nominal reference dimensions. Check the actual glass, FPC, PCB components and connector clearance before manufacturing. Display clearance is <strong>0.1 mm per edge</strong>, with a separate 0.25 mm adhesive bond line. Each size has independent glass, ledge and available FPC-relief parameters.</p>
<p>The two-screw clamp seats directly on a nominal <strong>22.225 mm (7/8-inch)</strong> handlebar. The square <strong>20 × 20 mm</strong> mounting pattern allows portrait or landscape installation. Set <strong>Settings &gt; Orientation</strong> to match; the screen and touch rotate together through all four angles. The WFD cable grommet has a nominal 3.5 mm bore for a 3.7 mm cable jacket. Test the actual seal and route the cable clear of screws and screen edges.</p>
<h2 id="board-wiring">Board wiring<a class="heading-anchor" href="#board-wiring" aria-label="Link to Board wiring" title="Link to Board wiring"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>These come from the PCB netlist, mapped through the S31-WROOM-1 module pinout.</p>
<div class="table-scroll" tabindex="0"><table>
<thead>
<tr>
<th>Function</th>
<th>GPIO / value</th>
</tr>
</thead>
<tbody>
<tr>
<td>I2C SDA / SCL (touch)</td>
<td>56 / 55</td>
</tr>
<tr>
<td>QSPI clock / chip select</td>
<td>54 / 47</td>
</tr>
<tr>
<td>QSPI data 0–3</td>
<td>43 / 44 / 45 / 46</td>
</tr>
<tr>
<td>Display reset / power enable</td>
<td>0 / 1</td>
</tr>
<tr>
<td>Display tearing effect (TE)</td>
<td>2</td>
</tr>
<tr>
<td>Touch reset / interrupt</td>
<td>38 / 57</td>
</tr>
<tr>
<td>CAN TX / RX (to transceiver)</td>
<td>6 / 7</td>
</tr>
<tr>
<td>USB D− / D+</td>
<td>33 / 34</td>
</tr>
</tbody>
</table></div>
<p>The profile runs the CPU at 320 MHz and the octal PSRAM at 250 MHz (<code>config/sdkconfig.s31</code>). The rev v0.0 module's eFuse reports a 300 MHz rating, so this is above it; it passed the PSRAM memory test and the full render profile on the PCB. If a board is unstable, try 240 MHz CPU and 200 MHz PSRAM.</p>
<p>CAN is enabled in all three WFD profiles and appears in Settings using the on-board transceiver. BLE is the initial transport selection; choose CAN in Settings to use the wired connection. Your selection is saved for subsequent boots.</p>
<p>The profile uses the <code>framebuffer</code> renderer and synchronises to the panel's tearing-effect output on GPIO2. The panel refreshes about every 16.8 ms (59.5 Hz). A presenter task starts each finished frame at vertical blanking, and a full frame transfers in about 11 ms at 80 MHz, so the write stays ahead of the panel scan and frames do not tear. Rendering continues into the next of three PSRAM framebuffers (<code>-DDISP_FRAMEBUFFERS=3</code>) meanwhile, so frame rates are not limited to divisions of the refresh rate. 80 MHz is the ceiling for the S31's general-purpose SPI peripheral; ESP-IDF rejects higher <code>DISP_QSPI_HZ</code> values at startup. If no TE edge arrives within 40 ms, the driver logs a warning and continues without synchronisation. Measured on the second PCB on 2026-11-27: page transitions about 55 FPS, swipes 53 FPS, stats flicks 38–40 FPS and scrolling 30–38 FPS.</p>
<p>If the touch controller does not respond at startup, the display keeps running and shows "Touchscreen not responding" along the bottom edge. The boot log then reports <code>Touch controller unavailable</code>, and <code>i2c.master: clear bus failed</code> if SDA is held low. Check the SDA path (GPIO56: module pin 38, FPC pin 5 and R5) for bridges or open joints.</p>
<p>GPIO54–57 are also the chip's pad-JTAG pins. GPIO37 selects the JTAG source at reset and is left unconnected on this PCB. If touch or the display clock misbehaves, check that pad JTAG is not claiming those pins.</p>
<h2 id="build-and-install">Build and install<a class="heading-anchor" href="#build-and-install" aria-label="Link to Build and install" title="Link to Build and install"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7 .1l3-3a5 5 0 0 0-7.1-7.1l-1.7 1.7M14 11a5 5 0 0 0-7-.1l-3 3a5 5 0 0 0 7.1 7.1l1.7-1.7"></path></svg></a></h2>
<p>Follow <a href="../../building/">building and installing</a> with the environment for your panel. For example, build the 2.06-inch version with:</p>
<pre><code class="language-sh">pio device list
pio run -e wheelfundisplay_206
</code></pre>
<p>ESP32-S31 support needs esptool 5.7 or newer. Older versions report "Unexpected chip ID value 32", so <code>pio upload</code> with the bundled esptool cannot flash this board. For a complete install with esptool, write the bootloader at 0x2000, the partition table at 0x8000, OTA data at 0x10000 and the application at 0x20000, and pass <code>--flash-mode keep --flash-freq keep --flash-size keep</code>. Forcing the mode, frequency or size rewrites the bootloader header, and the S31 ROM then rejects the bootloader with "Invalid image block". A complete USB installation can reset saved settings.</p>
<p>After installation, check the boot log for PSRAM detection, then confirm the dashboard, touch at all four orientations and CAN communication before mounting the display on a bike.</p>
`,headings:[{id:`choose-the-screen-size`,title:`Choose the screen size`,level:2},{id:`wfd-164`,title:`WFD 1.64`,level:3},{id:`wfd-206`,title:`WFD 2.06`,level:3},{id:`wfd-241`,title:`WFD 2.41`,level:3},{id:`case-glass-fit-and-mounting`,title:`Case, glass fit and mounting`,level:2},{id:`board-wiring`,title:`Board wiring`,level:2},{id:`build-and-install`,title:`Build and install`,level:2}],search:`Wheelie Fun Display uses a custom carrier PCB (WFB_DISP PCB3) with an ESP32-S31-WROOM-1-N16R16V module, 16 MB flash, 16 MB octal PSRAM, a 30-pin display FPC, an on-board CAN transceiver, a 5 V to 3.3 V regulator and native USB. Three panel sizes share the board wiring, with separate firmware profiles and native housings. These profiles are not in default_envs yet and have no release image or browser-installer entry. The measured PCB performance below concerns the 2.06-inch configuration; the other panels still need their own hardware checks. ESP-IDF 6.1 treats the ESP32-S31 as a bring-up target, and the module datasheet is preliminary (v0.5). Choose the screen size Panel Native resolution Panel / touch controller PlatformIO environment Column offset WFD 1.64 280 × 456 CO5300 / FT3168 wheelfundisplay_164 20 pixels WFD 2.06 410 × 502 CO5300 / FT3168 wheelfundisplay_206 22 pixels WFD 2.41 450 × 600 RM690B0 / FT6336U wheelfundisplay_241 16 pixels Select the environment for the fitted panel. The 2.41-inch panel uses a different controller. The 1.64-inch corner-safe insets are provisional and need checking on hardware. PlatformIO configuration is the source of truth for dimensions, pins and supported release targets. WFD 1.64 The compact panel has a dedicated housing and glue-lip FPC relief. See its interior, exploded view and assembly animation. WFD 2.06 This configuration uses the custom carrier and bare 2.06-inch panel. The complete Waveshare ESP32-S3 module has its own firmware environment and module case. See the WFD interior, exploded view and assembly animation. WFD 2.41 The larger panel has a dedicated housing and a square-cornered active area. Its current housing has no FPC relief. See its interior, exploded view and assembly animation. Case, glass fit and mounting Download the shared editable SolidCraft assembly or open the cases and mounts guide. Each WFD size includes PRINT and CNC variants sharing the same shell history. The two clamp halves are shared across every assembly. Panel Nominal glass width × height Glass corner radius WFD 1.64 26.74 × 41.62 mm 2.5 mm WFD 2.06 37.79 × 46.59 mm 10.5 mm WFD 2.41 44.72 × 61.56 mm 1 mm These are the native model's nominal reference dimensions. Check the actual glass, FPC, PCB components and connector clearance before manufacturing. Display clearance is 0.1 mm per edge, with a separate 0.25 mm adhesive bond line. Each size has independent glass, ledge and available FPC-relief parameters. The two-screw clamp seats directly on a nominal 22.225 mm (7/8-inch) handlebar. The square 20 × 20 mm mounting pattern allows portrait or landscape installation. Set Settings > Orientation to match; the screen and touch rotate together through all four angles. The WFD cable grommet has a nominal 3.5 mm bore for a 3.7 mm cable jacket. Test the actual seal and route the cable clear of screws and screen edges. Board wiring These come from the PCB netlist, mapped through the S31-WROOM-1 module pinout. Function GPIO / value I2C SDA / SCL (touch) 56 / 55 QSPI clock / chip select 54 / 47 QSPI data 0–3 43 / 44 / 45 / 46 Display reset / power enable 0 / 1 Display tearing effect (TE) 2 Touch reset / interrupt 38 / 57 CAN TX / RX (to transceiver) 6 / 7 USB D− / D+ 33 / 34 The profile runs the CPU at 320 MHz and the octal PSRAM at 250 MHz (config/sdkconfig.s31). The rev v0.0 module's eFuse reports a 300 MHz rating, so this is above it; it passed the PSRAM memory test and the full render profile on the PCB. If a board is unstable, try 240 MHz CPU and 200 MHz PSRAM. CAN is enabled in all three WFD profiles and appears in Settings using the on-board transceiver. BLE is the initial transport selection; choose CAN in Settings to use the wired connection. Your selection is saved for subsequent boots. The profile uses the framebuffer renderer and synchronises to the panel's tearing-effect output on GPIO2. The panel refreshes about every 16.8 ms (59.5 Hz). A presenter task starts each finished frame at vertical blanking, and a full frame transfers in about 11 ms at 80 MHz, so the write stays ahead of the panel scan and frames do not tear. Rendering continues into the next of three PSRAM framebuffers (-DDISP_FRAMEBUFFERS=3) meanwhile, so frame rates are not limited to divisions of the refresh rate. 80 MHz is the ceiling for the S31's general-purpose SPI peripheral; ESP-IDF rejects higher DISP_QSPI_HZ values at startup. If no TE edge arrives within 40 ms, the driver logs a warning and continues without synchronisation. Measured on the second PCB on 2026-11-27: page transitions about 55 FPS, swipes 53 FPS, stats flicks 38–40 FPS and scrolling 30–38 FPS. If the touch controller does not respond at startup, the display keeps running and shows "Touchscreen not responding" along the bottom edge. The boot log then reports Touch controller unavailable, and i2c.master: clear bus failed if SDA is held low. Check the SDA path (GPIO56: module pin 38, FPC pin 5 and R5) for bridges or open joints. GPIO54–57 are also the chip's pad-JTAG pins. GPIO37 selects the JTAG source at reset and is left unconnected on this PCB. If touch or the display clock misbehaves, check that pad JTAG is not claiming those pins. Build and install Follow building and installing with the environment for your panel. For example, build the 2.06-inch version with: pio device list pio run -e wheelfundisplay_206 ESP32-S31 support needs esptool 5.7 or newer. Older versions report "Unexpected chip ID value 32", so pio upload with the bundled esptool cannot flash this board. For a complete install with esptool, write the bootloader at 0x2000, the partition table at 0x8000, OTA data at 0x10000 and the application at 0x20000, and pass --flash-mode keep --flash-freq keep --flash-size keep. Forcing the mode, frequency or size rewrites the bootloader header, and the S31 ROM then rejects the bootloader with "Invalid image block". A complete USB installation can reset saved settings. After installation, check the boot log for PSRAM detection, then confirm the dashboard, touch at all four orientations and CAN communication before mounting the display on a bike.`};export{e as default};