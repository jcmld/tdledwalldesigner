# TD LED Wall Designer

**Live app:** https://jcmld.github.io/tdledwalldesigner/

A planning tool for technical directors and LED leads building ROE LED walls for corporate events:
**Graphite GP2.6**, **Diamond DM2.6** and **Black Pearl BP2V2**, ground-stacked or flown.

It runs in any modern browser, installs on a phone or laptop like an app, and works with no internet
after you have opened it online once.

Current version: **2.37** (shown in the app header).

## What the app does (version 2.00)

The app is laid out in numbered steps (the list on the left; on a phone, tap ☰):

1. **Project Dashboard** – the Project box is at the top (choose a project from the drop-down, then the project details), then totals for the show and a wall schedule.
2. **Wall Designer** – pick the wall name from the list (House Left, Upstage Center, House Right, Delay 1, Delay 2) or choose **Custom name** and type one; enter each wall by panel count or physical size; ground stacked or flown.
   On Graphite GP2.6 a **full panel** is 500 x 1000 mm and a **half panel** is 500 x 500 mm.
   Half-panel rows go **on top** for ground walls and **at the bottom** for flown walls.
   To change the order of walls, select a wall and tap **◀ Move earlier** or **Move later ▶** (under Duplicate /
   Delete wall). Tabs, drawings, the equipment list and the Screen Builder follow the new order: in the Screen
   Builder the wall screens swap places left to right, keeping the same gaps (screens you added by hand stay put).
3. **Weight and Ballast** – wall weight from spec sheets and your data file; ballast from the Encore ballast table.
4. **Processing and Data** – Brompton SX40 / XD plan and data cabling.
5. **Power Distribution** – TRUE1 circuits, Socapex breakouts and distros.
6. **Screen Builder** – arrange the walls with other screens; includes the Preset Guide.
7. **Content Guide** – a media content creation guide PDF for the content teams.
8. **Equipment List** – pull list for all walls with spares and ERF quantities.
9. **Shipping and Truck** – packages, weight, cube and truck space.
10. **Drawings and Outputs** – 11 x 17 PDF drawing set, Excel equipment list (a count column for each wall plus the totals), content guide and every Screen Builder export.
    When the set has more than one wall it includes **Equipment List - All Walls** (sheet G-002, or G-003 after the
    screen layout): one table with a column per wall, Need, Spare % and Order, the same numbers as the Excel list.
    The title block of every sheet and the content guide cover carry the gold TD LED icon.
11. **Rules and Settings** – the device data file and the rules used by the calculations.

The panel on the right shows the selected wall's key numbers and its SOP checks.

### The device data file (important)

This repository is public, so **Encore SOP values, the Encore ballast table and any value not yet taken from an
official spec sheet are not built in**. Load your private data file in **Rules and Settings > Device data file**.
It stays on that device and is never uploaded. Until it is loaded, ballast, most weights, rigging, shipping and the
Encore SOP checks show as **missing** – the app never guesses a value.

## Busy indicator

While the app is working (Curve Import **Analyze**, the drawing set PDF, the Excel equipment list, the content
guide PDF and the curve import PDF report) a gold spinning ball appears in the middle of the screen with a note of
what it is doing. It disappears by itself when the work is finished.

## Data direction

Primary data enters at the **bottom** of each column on ground walls and runs up; on **flown** walls it enters at the **top** and runs down. The redundant backup loop connects to the opposite end of the same column.

## Power direction (Graphite over 6 panels high)

On ROE Graphite GP2.6 walls **more than 6 full panels high**, power is wired **horizontally**: each circuit chains left to
right along one row, up to the per-circuit limit, and every row starts its own circuits. Walls 6 full panels high or less
keep vertical wiring (power enters the top panel of each column and chains down). The Power Wiring sheet, circuit
schedule, cable counts and Socapex breakouts follow the same rule.

## Redundancy (data and processor)

Each wall has two independent settings, in the wall inputs and on the **Processing** step:
**Data / XD redundancy** and **Processor redundancy**, giving No redundancy, Data redundancy only, Processor redundancy
only, or Full redundancy. The setting shows on the dashboard, the wall summary, the drawings and the equipment list.

- **Data / XD redundancy** (Brompton closed loop): trunk A is primary and pairs only with B; C is primary and pairs only
  with D. Redundant XDs mirror the primary XD positions and use the same port numbers. Primary data enters the first
  tile of each chain, redundancy the last. A port pair carries one port's capacity, so twice as many XDs are needed;
  up to 50 tiles per chain.
- **Processor redundancy:** one backup SX40 for every primary (P01-PRI / P01-RED), connected to the XD X2 inputs
  (primary to X1). Backup capacity is never added to usable capacity. Failover planning fields (automatic failover,
  output and video loss detection, delay, manual failover, return to primary, shared or independent video) document the
  intended setup; they don't configure the processors. Failover is not seamless: expect a brief loss of video.
- **IDs:** processors P01-PRI / P01-RED; XDs P01-XD-A-01 (processor, trunk, position); data cables
  P01-XD-A-01-01-PRI and P01-XD-B-01-01-RED.
- **Validation** (design only): trunk pairing, separate XDs, matching ports, tiles per chain, duplicate ports, outputs,
  bandwidth, processor capacity, chaining, backup hardware and failover settings, each PASS / WARNING / FAIL.
  **Failure validation** lists what each single failure affects and whether video recovers. The **Commissioning
  checklist** covers the on-site checks. All of it is on the Processing step and on the new **Redundancy Report**
  sheet (one per wall) in the drawing set.
- **Drawing colours:** primary LED data green, redundant LED data amber, primary processor trunk blue (solid),
  backup processor trunk purple (dashed).
- **Equipment list:** primary and redundancy hardware are separate rows (primary SX40 / backup SX40, primary XD /
  redundant XD, primary / backup processor trunks, primary / redundant home runs, video input cables, video DA).

## Curve Import And Geometry Analyzer (DXF)

Open **Wall Designer > Curve Import And Geometry Analyzer** to turn a Vectorworks curve into a buildable ROE wall.

1. **DXF file:** large Vectorworks files load in about a second: detailed symbols placed many times (such as the
   ROE panel symbol) are skipped, and a layer with "path" in its name (e.g. *Video-LED-LED wall path*) is picked
   automatically. Use an ASCII DXF exported from Vectorworks (not DWG or PDF). Lines inside groups and symbols,
   mirrored arcs and ellipses are read too. If nothing can be read, the app lists what it found in the file. The file,
   layer and path boxes are full width so long names are readable. Reads lines, polylines, lightweight polylines (with bulge arcs), arcs, circles and splines. Pieces
   that touch are joined into one path. Pick the **CAD layer** and the **wall path**.
2. **Units:** the file's units are detected; choose them if missing and tick **Scale confirmed**. To calibrate, type
   what the selected path really measures.
3. **The path is the** LED face, panel centerline or connection axis (centerline / axis are moved to the LED face
   using the cabinet depth where it's verified: Graphite 80 mm). Set which side the **audience** is on (top, bottom, left or right of the drawing, or left/right of the path direction) and whether
   **column 1** is at the path start or end.
4. **Analysis:** *Fit LED columns to a design curve* searches the whole wall at once using only 0°, ±3° and ±5°
   (no joint-by-joint rounding), tries the nearest column counts and start angles, and lists the best configurations
   with max, average and endpoint deviation. If the most accurate fit flips between concave and convex, a
   **no zig-zag** option (same column count, no flips) is listed next to it. *Measure an existing segmented wall* reads the angle at every corner;
   unsupported angles are shown in red and never replaced automatically.
5. **Plan view:** gray dashed = imported design, gold = LED wall, teal = connections, orange = over tolerance,
   red = unsupported. Drag to pan, scroll/pinch to zoom. Tap a connection to change its angle (the rest of the wall
   follows) or lock it before running Analyze again. **Lock the endpoint** keeps the far end on the design.
6. **Validation** is in three separate parts: geometric accuracy, hardware compatibility and structural engineering
   (always Engineering Review Required).
7. **Send results to Curve Designer > Custom automatically** (on by default): as soon as you Analyze, pick a
   configuration or change a connection, the column count and every connection angle go straight into
   **Curve Designer > Custom** for that wall. Results are only sent to the wall you analyzed, and never when the
   drawing has unsupported (red) angles. Untick it to send by hand with **Use this in Wall Designer**, which copies the columns and angles into the wall; power, data, processing, redundancy,
   weights, hardware, drawings and lists all update. The drawing set gains a **Curve Import Comparison** sheet.
   Downloads: **CSV** connection schedule, **DXF** (columns, joints, numbers and angles in the original units and
   position, to bring back into Vectorworks) and a **PDF report**. Your original DXF is never changed.
8. **Run the import tests** checks straight, constant-radius, compound and S-curves, unsupported angles, wrong units,
   unconfirmed scale, bad files, gaps, bulges, splines and joined paths.

## Header And Ground Hardware (1W / 2W)

The **Header And Ground Hardware** box in Wall Designer works out 1W and 2W bars from each wall's geometry:
header (hanging) bars for flown walls, ground plates / base bars for ground-stacked walls (never both).

- A **2W** assembly spans two neighbouring columns only when their joint is exactly **0°** and a 2W part exists for
  that panel family. A nonzero joint (±3°, ±5°, concave or convex) splits the wall into straight sections.
- Calculated **left to right**: the most 2W assemblies in each straight section, 1W for what's left.
  Check shown: 1W + 2 × 2W = columns. Example: sections of 3, 1, 4 and 2 columns = 4 × 2W + 2 × 1W.
- **Hardware selection:** Automatic optimization (default), 1W hardware only, or Manual assignment (tap a joint to
  pair or split two columns; a 2W can never bridge a nonzero joint, and no column can be in two assemblies).
- **Placement schedule:** ID (H01, H02...), columns, 1W/2W, part name. Counts feed the equipment list, Excel,
  weights, rigging, the dashboard and the drawings.
- **Overlay** (tick *Show hardware on drawings*): 1W teal, 2W gold, nonzero joints orange with the angle,
  unsupported in red. Shown above the LED on flown walls and below on ground walls, on the Overview sheet,
  the in-app strip and the curve plan views.
- **Profiles** are kept separate for Graphite, Diamond and Black Pearl. Part names come from the Encore calculator;
  manufacturer part numbers, approved angles and structural limits are marked **not verified** until ROE documents
  are loaded. Coverage is geometry only, never structural approval.
- **Built-in tests:** *Run the hardware calculation tests* runs the 8 required cases for flown and ground plus
  error cases (missing angles, unsupported angle, no 2W part, manual errors).

## Curve Designer (curved walls)

In **Wall Designer**, the **Curve Designer** box under the wall inputs bends a wall without changing its pixel canvas.

- **Wall geometry:** Flat, Concave, Convex or Custom. Angles are the turn between two neighbouring 500 mm columns
  (20 columns have 19 connections): 0°, ±3° or ±5°. Positive is concave (the ends come toward the audience).
- **Custom:** every connection gets its own angle drop-down (for example 0°, 0°, +3°, +5°, +3°, 0°), or tap connections in the plan view to select several and tap an angle. Tools: Apply all, Apply range,
  Mirror, Reverse curve, Reset to flat.
- **Dimensions:** developed width, chord width, overall width, curve depth, angular sweep, nominal radius and sagitta
  (uniform curves), pixel canvas. Example: 20 columns at 3° = 31.33 ft chord, 4.20 ft deep, 31.33 ft radius, 57°.
- **Find a curve that fits:** enter an opening width, a maximum depth and/or a target radius; the app lists
  column-and-angle options that fit (lock or unlock the panel count) and **Use** applies one.
- The dashboard wall schedule shows the shape, chord and depth. The drawing set adds a
  **Curve Plan And Connection Schedule** sheet for each curved wall, and the content guide notes the curve.
- **Engineering Review Required:** curved walls are geometry only. The flat-wall ballast table, brace and SOP checks
  do not approve a curve, so every curved wall shows a critical "Engineering Review Required" check. The ±3° and ±5°
  settings are proposed options; confirm ROE's limits for the panel and get Encore approval. Curving hardware,
  curved-wall ballast and rigging points will be added when approved data is available.

## LED Media Content Creation Guide

The guide uses the clean light layout: title page with a screen index, a **Main Screens** overview page, a
**Delay And Other Screens** overview page, one specification page per screen, export configuration and helpful tips.
On the **Content Guide** step, **Screen order and type** lets you move screens up or down (this sets their order
everywhere in the guide) and mark each one as a **Main screen** or a **Delay / other screen**. Screens with names like
Delay, Prompter, Confidence or DSM are marked as delay / other automatically.

## Install it as an app

- **iPhone / iPad (Safari):** open the site, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the site, tap **⋮**, then **Install app** (or **Add to Home screen**).
- **Laptop (Chrome or Edge):** click the **install** icon at the right end of the address bar, or **⋮ → Cast, save and share → Install page as app**.

After you have opened it online once, it works with no internet. It opens in its own window with the gold TD LED icon. If you installed it before v2.35 and still see the old icon, remove it from the home screen and add it again.

## Using the app

1. On the **Project Dashboard**, name the project. Everything saves on your device automatically as you type.
2. In **Wall Designer**, tap **+ Add wall** for each wall. Use **Duplicate** for walls of the same size – each stays its own wall.
3. **Save file** (top bar) downloads the project as a `.tdled.json` file. Keep it with the show files, or open it on
   another device with **Open file**.
4. **Choose project** at the top of the dashboard keeps one project per show on this device (New, Duplicate, Delete).

## Your projects on every device (sync file)

All your projects can live in **one sync file** (`TD-LED-Sync.json`) in a cloud folder that all your devices can see –
iCloud Drive, OneDrive, Google Drive or Dropbox. The **Sync across devices** box is on the Project Dashboard.

- **First device (laptop, Chrome or Edge):** click **Create sync file** and save it in your cloud folder. From then on
  every change saves to it automatically. When the app opens, click **Sync now** once if it asks (the browser needs
  your OK each time).
- **Another laptop:** click **Choose sync file** and pick the same file in the cloud folder.
- **iPhone, iPad, Android (and Safari/Firefox):** tap **Open sync file** when you start and pick the file from the
  cloud folder. When you finish, tap **Save sync file**, save it to the **same folder** and choose **Replace**.
- When two devices change the same project, the **newer change wins**. Deleted projects are deleted everywhere.
- On a laptop, if the top bar shows **Reconnect sync file**, click it and allow it – until you do, changes are not
  going to the sync file. On iPhone/iPad the **Sync file** button in the top bar takes you to the sync box.
- On iPad/iPhone with iCloud Drive, make sure the file has finished downloading in the Files app (no cloud icon
  next to it) before you open it, so you get the newest copy.
- Tick **Include my Encore data file** so a new device gets the ballast table and SOP values with your projects.
  The sync file is then private – keep it in your own cloud folder, never on GitHub.

### Panel data (spec values)

- Values come **only** from official ROE/Brompton spec sheets and Encore SOP values. Nothing is estimated.
- **Built in now:**
  - **ROE Graphite GP2.6 (4 in 1)** (SMD 1515 Black 4 in 1 common anode; ROE Graphite product page and brochure,
    March 2026): full panel 500 × 1000 × 80 mm, 8.6 kg (18.96 lb), 192 × 384 px, 250 W max / 125 W average,
    max hanging 12, max stacking 6; half panel 500 × 500 × 80 mm, 5.1 kg (11.24 lb), 192 × 192 px, 125 W / 62 W,
    max hanging 24, max stacking 12. ROE lists curving as concave 3°/5°, 0°, convex 3°/5°.
  - **Brompton SX40** processor (from the ROE SX40 spec sheet), shown for reference.
- **Still missing:** ROE Diamond DM2.6 and Black Pearl BP2V2 (waiting for their official spec sheets).
- To use your own values: in the **Panel data** section tap **Download blank data template**, fill in the
  values (millimetres and kilograms) from the official sheets, then tap **Load data file (JSON)**.
- A loaded data file stays **on that device only**. It is never uploaded and never goes into this public repository.
  **Remove loaded data** deletes it from the device.

## Installing and offline use

- **Laptop (Chrome or Edge):** open the live app and click **Install app** in the header
  (or the install icon in the address bar).
- **Android (Chrome):** tap **Install app**, or the browser menu → *Install app* / *Add to Home screen*.
- **iPhone / iPad (Safari):** tap the Share button → **Add to Home Screen**.
- After one visit while online, the app works with no internet. The header shows *Ready to work offline*.
- When a new version is published, the app picks it up the next time you open it online and shows
  **A new version of the app is ready — Refresh now**.

Installing and offline use only work on the live site (the https address above), not when you open a
downloaded copy of the HTML file directly.

## Coming in later versions

Structure, ballast (from the Encore ballast table), the Brompton processing plan, power distribution and data, Encore ground-support
and rigging SOP checks, an equipment pull list, an 11×17 PDF drawing set, an Excel equipment list, a content
creation guide, a screen layout drawing, and loading Excel data files.

## Privacy

Shows and loaded data files are stored only in your browser on your device. This repository is public, so it
never contains Encore SOP or ballast data, passwords or other private information.
