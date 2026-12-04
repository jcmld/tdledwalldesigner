# CLAUDE.md – rules for every session on this repository

## Who you are working with

The owner is **not a programmer**. For every change:
- Explain what you changed in plain language and in detail.
- Define technical terms the first time you use them (e.g. "branch", "commit", "service worker").
- Say exactly what to click or check (which button, which screen, what they should see).

## The project

- **TD LED Wall Designer** (short name `tdledwalldesigner`), repository `jcmld/tdledwalldesigner`.
- **Live site:** https://jcmld.github.io/tdledwalldesigner/ (GitHub Pages, served from `main`).
- For technical directors and LED leads planning ROE LED walls (Graphite **GP2.6**, Diamond **DM2.6**,
  Black Pearl **BP2V2**) for corporate events, ground-stacked and flown. Each wall is entered by tile count or
  physical size. The app works out the build: panels, structure, ballast (Encore ballast table), Brompton
  processing, power and data, and checks each wall against Encore ground-support and rigging SOPs.
- **Half-panel rows go on top for ground walls and at the bottom for flown walls.**
- Later versions: full equipment pull list and SOP checks per show; 11x17 PDF drawing set with the title block
  "Prepared by John Morgan, Senior Technical Director" (no Encore branding in title blocks, per the owner); Excel equipment list; content creation guide;
  screen layout drawing. **Page titles in PDFs use Title Case** (capital first letter on every word).

## Files

- `index.html` – the main app (HTML, CSS and JavaScript in one file). `const APP_VERSION` is shown in the header.
  Layout matches TD Audio Designer: top bar, numbered workflow steps on the left, working area, context panel on the right.
- `builder.html` – the Screen Builder and Preset Guide (based on PixelPlanner v4.00), opened inside `index.html`.
  Walls come from the Wall Designer inputs; its layout is saved inside each project.
- `pdf-lib.min.js` – PDF writer for the drawing set, content guide and PDF outputs (local copy, no CDN).
- `lib/pptxgen.bundle.js` – PowerPoint writer for the Preset Guide (local copy).
- `fonts/` – Roboto subsets (drawing set) and Inter subsets (content guide, SIL Open Font License) embedded in the PDFs only (the app itself uses system fonts).
- `sw.js` – service worker (offline support). Pages network-first with a short timeout, everything else cache-first.
  Its `VERSION` must always equal `APP_VERSION`. Every file above is in `PRECACHE`.
- `manifest.webmanifest` and `icons/` – make the app installable. Icons are made from the owner's gold "TD LED" app icon (v2.35, the gold LED panel artwork).
- `README.md` – user-facing documentation.
- No build step, no package manager. **Relative paths only** (the site lives in a sub-folder).

## Data rules (very important)

- Weights and values come **ONLY** from manufacturer spec sheets and Encore SOP values.
  **Never invent, estimate or "typical" a value.** If a value is missing, the app shows it as **missing**.
- **Never commit Encore SOP values or the Encore ballast table** – the repository is public. The app instead lets
  the user load a device data file (Rules and Settings > Device data file) that is stored on the device only.
  Its sections: `panels` (spec sheet values per panel type), `encore` (SOP rules, ballast table, TRUE1 columns per run,
  item weights, Encore calculator values, markets) and `reference` (values not yet verified from spec sheets:
  truss load tables, Brompton port limits, case sizes, cable weights). Code reads them through `DSEC()`, `PV()`, `EC`.
  Without the file those values are `NaN` and shown as **missing**; SOP checks say they were not run.
- Public ROE/Brompton specs may be built into `BUILT_IN_SPECS` only when taken from official spec sheets the user
  uploads. Until then they stay `null` (missing). Note the source in a comment.
- Test data with made-up numbers may be used in throwaway test scripts in the scratchpad only, never committed.
- **Never commit passwords, API keys or private data.** `.gitignore` blocks common Encore/data file names as a safety net.

## Storage and offline

- Projects save on the device (localStorage/IndexedDB) and can be saved/opened as `.tdled.json` project files.
  No account sync in v1.
- Must work fully offline on phone and laptop (show sites have bad Wi-Fi), including PDF/Excel export and the
  screen builder when those exist.
- Outside libraries load from a CDN with **exact version numbers** and are pre-cached by `sw.js` at install.
- **System fonts only**, no web fonts.

## Branches

- `main` is the live site.
- **Always work on the working branch `tdledwalldesigner-v2`** (version 2.xx), even when a session starts on a `claude/...` branch:
  ```
  git fetch origin tdledwalldesigner-v2
  git checkout tdledwalldesigner-v2   # or: git checkout -B tdledwalldesigner-v2 origin/tdledwalldesigner-v2
  ```
  `tdledwalldesigner-v1` is the old 1.xx branch and is no longer used.
  Commit and push there.
- **Push to `main` only when the owner says "push to main" or "make it live"**, and only after checking it's a clean
  fast-forward:
  ```
  git fetch origin main && git merge-base --is-ancestor origin/main tdledwalldesigner-v2
  git push origin tdledwalldesigner-v2:main
  ```
  **Never force-push `main`.** If the check fails, tell the owner before doing anything.
- A future v2 means a new `tdledwalldesigner-v2` branch from `main` and version 2.00 (then that becomes the working branch).

## Checklist for every change

1. Raise the version by 0.01 – `APP_VERSION` in `index.html` **and** `VERSION` in `sw.js`.
2. Update `README.md` and the in-app help text when visible behaviour changes.
3. Test in a browser: serve the folder with `python3 -m http.server`, load it with the pre-installed
   Playwright/Chromium, check for console errors and try the changed feature (phone width too).
4. Commit with the message `vX.YY: Short plain description` – one version per commit.
5. Push to the working branch.
6. Copy `index.html` to the scratchpad as `tdledwalldesigner-vX.YY.html` and send it to the owner so they can
   download and try it. Put `builder.html` inside that copy as `<script>window.__BUILDER_SRC=...</script>` (JSON string,
   `</` escaped, and its `window.__HOSTED=...` line changed to `window.__HOSTED=window.parent!==window;`) so the Screen
   Builder works in a single file or a preview. Do not commit that copy. Tell them what only works on the live site (installing, offline use).

## After every push to main

Tell the owner: the site updates in **1 to 3 minutes**; check the **version number in the app header**; if it still
shows the old one, **refresh the page** (an installed app may need closing and reopening, or tapping *Refresh now*).
