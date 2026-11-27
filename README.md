# TD LED Wall Designer

**Live app:** https://jcmld.github.io/tdledwalldesigner/

A planning tool for technical directors and LED leads building ROE LED walls for corporate events:
**Graphite GP2.6**, **Diamond DM2.6** and **Black Pearl BP2V2**, ground-stacked or flown.

It runs in any modern browser, installs on a phone or laptop like an app, and works with no internet
after you have opened it online once.

Current version: **1.00** (shown in the app header).

## What version 1.00 does

- One **show** with a list of **walls**.
- For each wall you choose:
  - a name,
  - the panel type (GP2.6, DM2.6 or BP2V2),
  - **Ground stacked** or **Flown**,
  - the size, either as **tiles** (panels wide × panels high) or as a **physical size** (width × height in metres or feet).
- **Half-panel rows:** enter tiles high ending in **.5** (for example 6.5 = 6 full rows + 1 half row).
  The half row is placed **on top** for ground walls and **at the bottom** for flown walls.
- Each wall shows its **full and half panel counts** and a **front-view drawing**
  (blue = full panels, orange = half panels).
- **Show totals** add up the panels for every wall by panel type.
- Any spec value that has not been supplied yet is shown clearly as **missing**. The app never guesses a value.

## Using the app

1. **Name the show** at the top. Everything saves on your device automatically as you type.
2. Tap **+ Add wall** for each wall and fill in its details.
3. **Save file** downloads the show as a project file (`.tdled.json`). Keep it, email it, or open it on another
   device with **Open file**.
4. **New show** clears the current show (save a file first if you want to keep it).
5. Each wall has **↑ / ↓** to reorder, **Duplicate** and **Delete**.

### Entering size as a physical size

Converting metres or feet into tiles needs the panel width and height. Until those values are loaded
(see *Panel data* below) the app tells you they are missing; use tiles instead.
With the values loaded, it uses the **largest layout that fits inside** the size you entered and shows the real size.

### Panel data (spec values)

- Values come **only** from official ROE/Brompton spec sheets and Encore SOP values. Nothing is estimated.
- No official spec sheet values are built in yet, so all of them show as **missing** for now.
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

Structure, ballast (from the Encore ballast table), Brompton processing, power and data, Encore ground-support
and rigging SOP checks, an equipment pull list, an 11×17 PDF drawing set, an Excel equipment list, a content
creation guide, a screen layout drawing, and loading Excel data files.

## Privacy

Shows and loaded data files are stored only in your browser on your device. This repository is public, so it
never contains Encore SOP or ballast data, passwords or other private information.
