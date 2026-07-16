<div align="center">

# GLITCHLAB — cyberpunk photo lab

Zamień każde zdjęcie w rozstrojony, neonowy artefakt. Filtry VHS, glitch, neon i 8-bit
na żywo z kamery telefonu. Bez konta, bez internetu, bez wysyłania zdjęć — wszystko liczy się lokalnie.

![GLITCHLAB](docs/screenshots/app-mobile.png)

</div>

## Instalacja (Android)

1. Pobierz plik **`app-debug.apk`** z zakładki **[Releases](../../releases)** (albo zbuduj samodzielnie — [patrz niżej](#budowanie)).
2. Otwórz plik na telefonie. Android poprosi o zgodę na instalację z nieznanego źródła — zezwól.
3. Uruchom **GLITCHLAB**. Przy pierwszym użyciu kamery zezwól na dostęp (albo od razu wgraj zdjęcie z galerii).

> To wersja testowa (podpisana kluczem debug) — nie ma jej jeszcze w Google Play.

## Jak używać

1. **Podaj obraz** — `START CAMERA` (podgląd na żywo) lub `UPLOAD PHOTO` z galerii.
2. **Wybierz kanał** — przewiń pasek filtrów na dole i dotknij, np. `VHS-84`, `NEON.CITY`, `8BIT.DREAM`.
3. **Zrób ujęcie** — duży okrągły spust. Trafiasz do edytora.
4. **Dostrój i zapisz** — suwaki miksera warstw, `CHAOS` losuje efekt, `EXPORT PNG` zapisuje zdjęcie.

## Filtry

Jedna klatka przepuszczona przez kolejne kanały:

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-01-vhs84.png" alt="VHS-84"><br><b>VHS-84</b></td>
    <td align="center"><img src="docs/screenshots/filter-02-glitchcore.png" alt="GLITCH.CORE"><br><b>GLITCH.CORE</b></td>
    <td align="center"><img src="docs/screenshots/filter-03-neoncity.png" alt="NEON.CITY"><br><b>NEON.CITY</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-04-8bit.png" alt="8BIT.DREAM"><br><b>8BIT.DREAM</b></td>
    <td align="center"><img src="docs/screenshots/filter-05-dither.png" alt="DITHER.MONO"><br><b>DITHER.MONO</b></td>
    <td align="center"><img src="docs/screenshots/filter-06-holo.png" alt="HOLO.SHIFT"><br><b>HOLO.SHIFT</b></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-07-crt.png" alt="CRT.DECAY"><br><b>CRT.DECAY</b></td>
    <td align="center"><img src="docs/screenshots/filter-08-rgbshift.png" alt="RGB.SHIFT"><br><b>RGB.SHIFT</b></td>
    <td align="center"><img src="docs/screenshots/filter-00-clean.png" alt="CLEAN.RAW"><br><b>CLEAN.RAW</b></td>
  </tr>
</table>

Plus mikser 13 warstw (RGB split, scanlines, noise, pixelate, bloom, vignette, dither, hue shift…) — efekty się nakładają.

## Prywatność

Zdjęcia nigdy nie opuszczają telefonu. Cała obróbka odbywa się lokalnie na WebGL — brak serwera, brak konta, brak wysyłki.

## Budowanie

Aplikacja to statyczne SPA (TanStack Start / React) opakowane w [Capacitor](https://capacitorjs.com). Wymaga [Bun](https://bun.sh), JDK 17+ i Android SDK.

```bash
bun install
bun run apk     # build SPA → cap sync → APK debug
```

Gotowy plik: `android/app/build/outputs/apk/debug/app-debug.apk` · appId `dev.glitchlab.app`.

Podgląd w przeglądarce: `bun run dev`. Więcej skryptów (`build:mobile`, `cap:sync`) w [`package.json`](package.json).
