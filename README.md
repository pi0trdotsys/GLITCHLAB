<div align="center">

# GLITCHLAB — cyberpunk photo lab

**Cyfrowy „cyberdeck" w przeglądarce i jako aplikacja na Androida.**
Robisz zdjęcie kamerą z podglądem filtra na żywo albo wgrywasz istniejący obraz,
nakładasz warstwowe efekty w stylu rozstrojonego CRT / VHS i pobierasz gotowy PNG.

`▮ LOCAL RENDER · WEBGL · NO UPLOAD`

![GLITCHLAB — ekran główny](docs/screenshots/app-desktop.png)

</div>

## O projekcie

GLITCHLAB to **kliencki „ciemniania" do zdjęć** inspirowany estetyką rozstrojonego
sygnału wideo — VHS, glitch, neon, 8-bit. Cała obróbka dzieje się **lokalnie w
przeglądarce na WebGL**: obraz z kamery lub pliku trafia na `<canvas>`, gdzie jeden
fragment shader miksuje wybrane warstwy efektów w czasie rzeczywistym. Podgląd i
eksport używają tego samego shadera, więc to co widzisz, to co zapiszesz (WYSIWYG).

- **Bez logowania, bez backendu, bez wysyłania zdjęć na serwer** — prywatność z definicji.
- **Działa na dwa sposoby**: jako strona (deploy na Cloudflare) oraz jako natywna
  aplikacja na Androida (APK) opakowana Capacitorem.
- **9 „kanałów" filtrów** + ręczny mikser warstw do własnych ustawień.

Pełen opis wizji i szczegóły techniczne filtrów: [`.lovable/plan.md`](.lovable/plan.md).

## Zrzuty ekranu

### Deck (główny ekran przechwytywania)

Wielki wizjer, spust migawki, karuzela kanałów i pasek narzędzi — całość w stylu
cyberdeck. Po lewej desktop, po prawej wersja mobilna (Android):

<table>
  <tr>
    <td width="66%"><img src="docs/screenshots/app-desktop.png" alt="Ekran deck – desktop"></td>
    <td width="34%"><img src="docs/screenshots/app-mobile.png" alt="Ekran deck – mobile"></td>
  </tr>
</table>

### Galeria filtrów

Ta sama klatka przepuszczona przez kolejne kanały (na żywo, prosto z renderera):

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-01-vhs84.png" alt="VHS-84"><br><b>VHS-84</b><br><sub>tape decay</sub></td>
    <td align="center"><img src="docs/screenshots/filter-02-glitchcore.png" alt="GLITCH.CORE"><br><b>GLITCH.CORE</b><br><sub>signal loss</sub></td>
    <td align="center"><img src="docs/screenshots/filter-03-neoncity.png" alt="NEON.CITY"><br><b>NEON.CITY</b><br><sub>midnight glow</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-04-8bit.png" alt="8BIT.DREAM"><br><b>8BIT.DREAM</b><br><sub>16 colors</sub></td>
    <td align="center"><img src="docs/screenshots/filter-05-dither.png" alt="DITHER.MONO"><br><b>DITHER.MONO</b><br><sub>bayer 4x4</sub></td>
    <td align="center"><img src="docs/screenshots/filter-06-holo.png" alt="HOLO.SHIFT"><br><b>HOLO.SHIFT</b><br><sub>rainbow leak</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/filter-07-crt.png" alt="CRT.DECAY"><br><b>CRT.DECAY</b><br><sub>phosphor burn</sub></td>
    <td align="center"><img src="docs/screenshots/filter-08-rgbshift.png" alt="RGB.SHIFT"><br><b>RGB.SHIFT</b><br><sub>misaligned</sub></td>
    <td align="center"><img src="docs/screenshots/filter-00-clean.png" alt="CLEAN.RAW"><br><b>CLEAN.RAW</b><br><sub>bez filtra</sub></td>
  </tr>
</table>

> Obrazy w galerii to renderowana syntetyczna scena — realne zdjęcia z kamery
> wyglądają równie soczyście.

## Funkcje

- **Podgląd na żywo** z kamery (`getUserMedia`, przełącznik przód/tył) lub upload z pliku.
- **9 kanałów filtrów** renderowanych na `<canvas>` / WebGL (patrz galeria powyżej).
- **Mikser warstw** — suwaki i toggle efektów: intensywność, RGB split, scanlines,
  noise, pixelate, posterize, bloom, vignette, barrel (CRT), glitch, dither,
  duotone, hue shift. Efekty się stackują.
- **CHAOS / RESET FX** — losowanie i reset parametrów.
- **Eksport PNG** — ten sam shader w podglądzie i w eksporcie (WYSIWYG).
- Spójny styl cyberdeck / rozstrojony CRT, w tym ekran błędu `NO SIGNAL`.

## Stack

- **TanStack Start** (React 19) — czysto frontendowo, bez server functions.
- **Vite 8** + **Tailwind CSS 4** + **shadcn/radix** (mocno przestylowane).
- **Zustand** (stan sesji: aktywne zdjęcie, filtr, parametry warstw).
- **motion/react** (przejścia „channel switch", pulsy HUD).
- **Capacitor 8** — pakowanie buildu SPA do natywnego APK na Androida.
- Deploy webowy: Cloudflare (przez nitro), synchronizowany z [Lovable](https://lovable.dev).

## Wymagania

- [Bun](https://bun.sh) (menedżer pakietów i runner skryptów).
- Do builda Androida: **JDK 17+** oraz **Android SDK** (platform-tools, build-tools,
  platform `android-35`+). Ścieżkę SDK ustaw w `android/local.properties`
  (`sdk.dir=/ścieżka/do/Android/sdk`) lub przez zmienną `ANDROID_HOME`.

## Uruchomienie (web)

```bash
bun install
bun run dev          # serwer deweloperski
bun run build        # produkcyjny build webowy (Cloudflare / nitro)
bun run preview      # podgląd builda
```

## Build aplikacji na Androida (APK)

Build mobilny jest oddzielony od webowego przez zmienną `CAPACITOR_BUILD=1`:
wyłącza nitro i włącza tryb **SPA** w TanStack Start, generując statyczny bundle
(`dist/client/`) z prerenderowaną powłoką `index.html`, którą Capacitor ładuje
w WebView. Normalny `bun run build` (deploy Lovable/Cloudflare) pozostaje bez zmian.

```bash
# platforma Android jest już dodana w android/;
# gdyby jej brakowało: bunx cap add android

bun run apk          # build SPA → cap sync → ./gradlew assembleDebug
```

Skróty w `package.json`:

| Skrypt | Co robi |
| --- | --- |
| `build:mobile` | build SPA (`CAPACITOR_BUILD=1`) + kopiuje powłokę do `index.html` |
| `cap:sync` | `build:mobile` + `cap sync android` |
| `apk` | `cap:sync` + `./gradlew assembleDebug` |

Gotowy plik: `android/app/build/outputs/apk/debug/app-debug.apk`.

- **appId:** `dev.glitchlab.app` · **nazwa:** `GLITCHLAB`
- Uprawnienia: `INTERNET`, `CAMERA` (podgląd kamery na żywo; przy odmowie tryb upload nadal działa).

Instalacja na podłączonym urządzeniu / emulatorze:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
```

> To build **debug** (podpisany kluczem debugowym) — do testów, nie do publikacji
> w sklepie. Wydanie release wymaga własnego keystore i `assembleRelease`.

## Struktura projektu

```text
src/
  routes/          __root.tsx (head, fonty, overlay), index.tsx (Capture), edit.tsx (Edit)
  components/       Viewfinder, ShutterButton, FilterCarousel, LayerMixer, HudFrame
  lib/              camera.ts, renderer.ts, filters.ts, download.ts
  store/session.ts  zustand: activePhoto, filter, params
  styles.css        tokeny cyberdeck + custom utilities (scanlines, glitch-text)
android/            natywny projekt Capacitora (Android)
capacitor.config.ts konfiguracja Capacitora (appId, webDir = dist/client)
docs/screenshots/   zrzuty ekranu użyte w tym README
```
