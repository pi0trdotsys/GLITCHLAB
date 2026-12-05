<div align="center">

# GLITCHLAB

**Client-side, zero-backend cyberpunk photo lab · Cyberpunkowe laboratorium zdjęć w przeglądarce, bez backendu**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![License](https://img.shields.io/github/license/pi0trdotsys/GLITCHLAB)](LICENSE)
[![CI](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

Zamień każde zdjęcie w rozstrojony, neonowy artefakt. Filtry VHS, glitch, neon i 8-bit
na żywo z kamery. Bez konta, bez internetu - wszystko liczy się lokalnie na telefonie.

![GLITCHLAB](docs/screenshots/app-mobile.png)

</div>

## Funkcje

- Podgląd na żywo z kamery albo wgranie zdjęcia z galerii
- 9 kanałów filtrów: VHS-84, GLITCH.CORE, NEON.CITY, 8BIT.DREAM, DITHER.MONO, HOLO.SHIFT, CRT.DECAY, RGB.SHIFT - plus mikser 13 warstw, które nakładają się na siebie
- Dostrajanie suwakami miksera (albo `CHAOS`) i zapis przez `EXPORT PNG`
- Prywatność: zdjęcia nigdy nie opuszczają telefonu. Cała obróbka odbywa się lokalnie na WebGL - brak serwera, konta i wysyłki

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-01-vhs84.png" alt="VHS-84"><br><b>VHS-84</b></td>
    <td align="center"><img src="docs/screenshots/filter-03-neoncity.png" alt="NEON.CITY"><br><b>NEON.CITY</b></td>
    <td align="center"><img src="docs/screenshots/filter-08-rgbshift.png" alt="RGB.SHIFT"><br><b>RGB.SHIFT</b></td>
  </tr>
</table>

## Technologie

- TypeScript, React 19, TanStack Start / Router, Vite
- Tailwind CSS v4, komponenty Radix UI
- Renderer WebGL (`src/lib/renderer.ts`, filtry w `src/lib/filters.ts`)
- Capacitor 8 (wrapper Androida, wtyczki Filesystem i Share)

## Jak zacząć

### Instalacja (Android)

1. Pobierz `app-debug.apk` z [najnowszego wydania](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest).
2. Otwórz plik na telefonie i zezwól na instalację z nieznanego źródła.
3. Uruchom GLITCHLAB i zezwól na dostęp do kamery (lub od razu wgraj zdjęcie z galerii).

### Jak używać

1. Podaj obraz - `START CAMERA` (podgląd na żywo) lub `UPLOAD PHOTO`.
2. Wybierz filtr z paska kanałów na dole.
3. Dotknij spustu, dostrój suwakami miksera (albo `CHAOS`) i zapisz przez `EXPORT PNG`.

### Uruchomienie ze źródeł

```bash
bun install
bun run dev
```

Zbudowanie debugowego APK (wymaga toolchaina Androida): `bun run apk`.

## Status projektu

Aktywny (Active)

## Licencja

MIT - zobacz [LICENSE](LICENSE).
