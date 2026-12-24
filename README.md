<div align="center">

# GLITCHLAB

**Client-side, zero-backend cyberpunk photo lab · Cyberpunkowe laboratorium zdjęć w przeglądarce, bez backendu**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![License](https://img.shields.io/github/license/pi0trdotsys/GLITCHLAB)](LICENSE)
[![CI](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

Turn any photo into a detuned, neon artifact. VHS, glitch, neon and 8-bit filters
live from the camera. No account, no upload - every photo is processed on your phone.

![GLITCHLAB](docs/screenshots/app-mobile.png)

</div>

## Features

- Live camera preview or photo upload from the gallery
- 9 filter channels: VHS-84, GLITCH.CORE, NEON.CITY, 8BIT.DREAM, DITHER.MONO, HOLO.SHIFT, CRT.DECAY, RGB.SHIFT - plus a mixer with 13 layers that stack on top of each other
- Fine-tune with the mixer sliders (or hit `CHAOS`) and save the result with `EXPORT PNG`
- Private by design: photos are processed on the phone with WebGL and leave it only when you share an export yourself - no server, no account, no upload
- Updates from inside the app: it finds a new version, lists everything that changed and installs it once you confirm
- Goes online for two things only: fonts from Google Fonts, and new versions of the app from this repository's releases on GitHub. Filters and export work without a connection

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-01-vhs84.png" alt="VHS-84"><br><b>VHS-84</b></td>
    <td align="center"><img src="docs/screenshots/filter-03-neoncity.png" alt="NEON.CITY"><br><b>NEON.CITY</b></td>
    <td align="center"><img src="docs/screenshots/filter-08-rgbshift.png" alt="RGB.SHIFT"><br><b>RGB.SHIFT</b></td>
  </tr>
</table>

## Tech stack

- TypeScript, React 19, TanStack Start / Router, Vite
- Tailwind CSS v4, Radix UI primitives
- WebGL renderer (`src/lib/renderer.ts`, filters in `src/lib/filters.ts`)
- Capacitor 8 (Android wrapper, Filesystem and Share plugins)

## Getting started

### Android

1. Download the APK from the [latest release](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest). You do this once: from 1.1.0 on, new versions install from inside the app.
2. Open the file on your phone and allow installation from unknown sources.
3. Launch GLITCHLAB and allow camera access (or upload a photo from the gallery right away).

### How to use

1. Provide an image - `START CAMERA` (live preview) or `UPLOAD PHOTO`.
2. Pick a filter from the channel bar at the bottom.
3. Tap the shutter, fine-tune with the mixer sliders (or `CHAOS`) and save via `EXPORT PNG`.

### Run from source

```bash
bun install
bun run dev
```

Build a debug APK (requires the Android toolchain): `bun run apk`.

## Project status

Active

## License

MIT - see [LICENSE](LICENSE).
