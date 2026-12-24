<div align="center">

<img src="android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png" width="96" alt="">

# GLITCHLAB

**Turn any photo into a detuned neon artifact: VHS, glitch, neon and 8-bit filters, live from the camera.**

🇬🇧 English · [🇵🇱 Polski](README.pl.md)

[![CI](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/pi0trdotsys/GLITCHLAB)](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest)
![Android 7+](https://img.shields.io/badge/Android-7%2B-3DDC84?logo=android&logoColor=white)
[![License](https://img.shields.io/github/license/pi0trdotsys/GLITCHLAB)](LICENSE)

[**Download**](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest) · [Changelog](CHANGELOG.md) · [Report a problem](https://github.com/pi0trdotsys/GLITCHLAB/issues)

</div>

GLITCHLAB is a cyberpunk photo lab for Android and the browser. Point the camera or pick a photo, choose a channel, pull the trigger, and bend the picture further with the mixer. Everything happens on your device: there is no account, no server and no upload.

## Screenshots

| GLITCH.CORE | NEON.CITY | Edit screen |
| --- | --- | --- |
| <img src="docs/screenshots/en/app-mobile.png" width="240" alt="Main screen with a city picture torn apart by the GLITCH.CORE channel"> | <img src="docs/screenshots/en/app-mobile-neon.png" width="240" alt="The same picture in the NEON.CITY channel"> | <img src="docs/screenshots/en/app-mobile-edit.png" width="240" alt="Edit screen on a phone: the picture with an effect, the channels and the mixer sliders"> |

<p align="center">
  <img src="docs/screenshots/en/app-desktop.png" width="760" alt="Edit screen in a browser: the picture on the left, the mixer sliders on the right"><br>
  <sub>The edit screen in a browser: every channel is a starting point for the mixer.</sub>
</p>

<details>
<summary><b>All channels on the same picture</b></summary>
<br>

| CLEAN.RAW | VHS-84 | GLITCH.CORE |
| --- | --- | --- |
| <img src="docs/screenshots/filter-00-clean.png" width="240" alt="CLEAN.RAW: the original picture"> | <img src="docs/screenshots/filter-01-vhs84.png" width="240" alt="VHS-84: tape noise and scanlines"> | <img src="docs/screenshots/filter-02-glitchcore.png" width="240" alt="GLITCH.CORE: shifted blocks and split colors"> |
| **NEON.CITY** | **8BIT.DREAM** | **DITHER.MONO** |
| <img src="docs/screenshots/filter-03-neoncity.png" width="240" alt="NEON.CITY: neon colors"> | <img src="docs/screenshots/filter-04-8bit.png" width="240" alt="8BIT.DREAM: big pixels and 16 colors"> | <img src="docs/screenshots/filter-05-dither.png" width="240" alt="DITHER.MONO: a dither pattern"> |
| **HOLO.SHIFT** | **CRT.DECAY** | **RGB.SHIFT** |
| <img src="docs/screenshots/filter-06-holo.png" width="240" alt="HOLO.SHIFT: rainbow colors"> | <img src="docs/screenshots/filter-07-crt.png" width="240" alt="CRT.DECAY: an old curved screen"> | <img src="docs/screenshots/filter-08-rgbshift.png" width="240" alt="RGB.SHIFT: red, green and blue moved apart"> |

</details>

## Features

- **Live preview**: filters run on the camera picture before you take the photo. You can also load one from the gallery.
- **Nine channels**: CLEAN.RAW, VHS-84, GLITCH.CORE, NEON.CITY, 8BIT.DREAM, DITHER.MONO, HOLO.SHIFT, CRT.DECAY and RGB.SHIFT.
- **A mixer with 13 sliders**: layers stack on top of each other, from scanlines and tape noise to CRT curvature and hue shift.
- **CHAOS**: one button that sets everything at random, for when you have no idea what you want.
- **PNG export**: the saved picture goes through the same renderer as the preview, so you get what you saw.
- **Private by design**: photos never leave the device unless you share an export yourself.
- **Polish and English**: the app follows the language of your phone, and you can choose one yourself under **Language**.
- **Updates from inside the Android app**: it finds a new version, lists everything that changed and installs it once you confirm.

## Getting started

### Install

1. On a phone with Android 7.0 or newer, download the `.apk` file from the [latest release](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest).
2. Open it and allow installation from this source when Android asks.
3. Launch GLITCHLAB and allow access to the camera, or load a photo from the gallery right away.

### Update

You download the file once. From version 1.1.0 on, the app takes new versions from this repository's [releases](https://github.com/pi0trdotsys/GLITCHLAB/releases) itself. It looks for them when you open it, at most every 6 hours. About once a day it also checks in the background, even if you never open it, and sends one notification per version, with the list of changes and an **Update** button. A switch in the **Updates** section turns the notifications off. Before installing, it checks that the file is exactly the one published here, is newer and is signed with the same key. You can also check by hand and read the history of changes under **Updates** at the bottom of the main screen.

### Build from source

```bash
bun install
bun run dev     # in a browser
bun run apk     # debug APK, in android/app/build/outputs/apk/debug/
```

The APK needs JDK 21 and Android SDK 36.

## How to use

1. Give it a picture: `START CAMERA` for a live preview or `UPLOAD PHOTO`.
2. Pick a channel from the bar at the bottom.
3. Tap the shutter, adjust the sliders (or hit `CHAOS`) and save with `EXPORT PNG`. On Android the share menu opens, and you choose where the picture goes.

## Privacy

Photos are processed on the device with WebGL. The app goes online only for:

- **Google Fonts**, for its typefaces,
- **GitHub**, on Android, for the public list of releases and a new version.

Filters and export work without a connection.

## Tech stack

- TypeScript, React 19, TanStack Start and Router, Vite
- Tailwind CSS 4, Radix UI
- WebGL for all filters
- Capacitor 8 with a native Android part in Java; the Filesystem and Share plugins

## Development

| Where | What |
| --- | --- |
| `src/lib/renderer.ts` | WebGL renderer, shared by the preview and the export |
| `src/lib/filters.ts` | channels and mixer sliders |
| `src/routes/index.tsx` | main screen: camera, channels, shutter |
| `src/routes/edit.tsx` | edit screen: mixer and export |
| `android/` | Android shell, updates from inside the app |

`bun run lint` checks the code, `bun run test` checks that both languages have every text, `bun run build` builds the web version. The project is connected to [Lovable](https://lovable.dev): do not rewrite its published Git history (see [AGENTS.md](AGENTS.md)).

## Project status

Active.

## License

MIT, see [LICENSE](LICENSE).
