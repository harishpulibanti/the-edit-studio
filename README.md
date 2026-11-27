# TES – The Edit Studio

A Canva-style design studio for **RupeeMetrics**: newsletters, slide decks and social posts, with the RupeeMetrics brand built in.

## Download for Windows

Get the latest installer from **[Releases](https://github.com/harishpulibanti/the-edit-studio/releases/latest)**:

- `TES-Setup-x.y.z.exe` installs TES for your Windows account (no admin rights needed) and **updates itself** when a new release is published.
- `TES-Portable-x.y.z.exe` runs without installing. It does not update itself.

Windows may show "Windows protected your PC" the first time, because the app is not code-signed. Choose **More info → Run anyway**.

You can also use TES in a browser at **https://harishpulibanti.github.io/the-edit-studio/**. In the browser, designs are saved as files you download, and photo search is not available.

## What it does

- **Backgrounds:** solid, gradient and radial fills, up to four soft light glows (like the newsletter's mint corner), photo backgrounds with blur and darkening, 17 patterns, film grain, and 25 presets
- **Patterns and decor:** dots, halftones, waves, zigzags, echo outlines, sunbursts and more, in any shape
- **Fonts:** 1,000+ fonts built in and working offline, with a searchable picker that previews each font, tabs for Cinematic, Sans, Serif, Display, Handwriting, Mono and Hindi & Tamil, and a Recent list. Fonts used in a design are embedded in its exports.
- **Text effects:** shadow, lift, hollow, splice, outline, echo, glitch, neon, background box, curved text and gradient text
- **Tools:** QR codes, copy and paste style, grid, margins and snap, find and replace, present mode
- **Pages:** A4 newsletters, 16:9 and 4:3 slides, Instagram and LinkedIn sizes, or any custom size
- **Templates:** the four-page RupeeMetrics Monthly layout, ready for each new issue
- **Icons:** 33,000+ built in, from 19 open-licence sets (Material, Tabler, Bootstrap, IconPark, Unicons, Boxicons, Lucide and more), searchable all at once
- **Elements:** text with the green serif accent (`*like this*`), 30+ shapes, 3D shapes, charts, tables, arrows and connectors
- **Diagrams:** flowcharts, timelines, swimlanes, Gantt, SWOT, org charts, mind maps, KPI tiles, slide elements
- **Frames:** shape frames, collage grids, device mock-ups, Polaroids and photo layouts
- **Photo editing:** brightness, contrast, saturation, warmth, looks, colour wash, fades, crop to shape, blend modes
- **Effects:** shadows, glow, 3D depth, bevel, gloss, outlines, blur
- **Export:** PDF, PNG and JPG (page, selection or all pages), web page, and the editable project file
- **Free photo search** (Windows app) through Openverse, with licence credits kept

Designs are saved to **Documents › TES**; exports go to **Documents › TES › Exports**.

## How the repo is organised

```
web/src/        the app: src.html (layout and styles), app.js, diagrams.js, frames.js, extras.js, fonts.js
web/assets/     brand fonts, font library (gfonts), icon library, template photos
scripts/build.py  assembles everything into dist/web (browser) and desktop/app (offline)
desktop/        the Windows app (Electron): main.js, preload.js, installer settings
.github/workflows/  builds the Windows installer and the web version automatically
```

## Releasing a new version

1. Make your changes under `web/src` and push them to `main`. GitHub builds a test installer (download it from the run's **Artifacts**) and refreshes the web version.
2. When you're ready to release, raise `"version"` in `desktop/package.json` (for example `1.0.0` → `1.0.1`) and push.
3. GitHub sees the new version, builds the installer and publishes it as release `v1.0.1`. Installed copies of TES find it, download it and offer to restart.

## Building on your own computer

You need Node.js 20 and Python 3.

```
cd desktop
npm install
npm run prebuild   # builds the app from web/src
npm start          # opens TES
npm run dist       # makes the installer in desktop/dist
```

See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md) for the open-source fonts, icons and libraries TES uses.
