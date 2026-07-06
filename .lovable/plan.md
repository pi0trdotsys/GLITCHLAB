# GLITCHLAB — plan aplikacji

Cyfrowy „cyberdeck" w przeglądarce: robisz zdjęcie kamerą (z podglądem filtra na żywo) albo wgrywasz istniejące, aplikujesz warstwowe efekty elektroniczne i pobierasz PNG. Bez logowania, bez backendu — wszystko dzieje się lokalnie w przeglądarce.

## Kierunek wizualny

Jeden zdecydowany styl: ciemny cyberdeck / rozstrojony CRT.
- Tło: głęboka czerń z lekkim purpurowo-cyjanowym vignette, subtelne scanlines i grain w tle.
- Akcenty neonowe: hot magenta `#FF2E88`, cyan `#00E5FF`, toxic green `#39FF7A`, amber ostrzegawczy `#FFB020`.
- Typografia: mono display (JetBrains Mono / Space Mono) dla HUD i etykiet + kondensowany sans (Barlow Condensed) dla nagłówków sekcji.
- Mikro-ruch: pulsujący kropka REC, przelatujący scanline po viewfinderze, krótki „channel switch" glitch przy zmianie filtra, chromatic aberration na hoverze.
- Ramka viewfindera jak w kamerze wideo: REC ● 00:00:14:22 · ISO · CH 03 · SIGNAL ▮▮▮▮▯

## Ekrany

1. **Capture (główny)**
   - Duży wizjer z live podglądem kamery + aktywnym filtrem nałożonym w czasie rzeczywistym.
   - Overlay HUD: timecode, nazwa aktywnego kanału filtra, poziomy „sygnału".
   - Dolny pasek: przełącznik kamera przód/tył, spust migawki (duży, okrągły, świecący), upload z pliku.
   - Karuzela „kanałów" (filtrów) z miniaturami: `VHS-84`, `GLITCH.CORE`, `NEON CITY`, `8BIT DREAM`, `DITHER`, `HOLO`, `CRT DECAY`, `PIXEL SORT`, `RGB SHIFT`.
2. **Edit**
   - Zdjęcie po lewej / na górze; po prawej / na dole panel „miksera": suwaki i toggle warstw (Intensywność, RGB split, Scanlines, Noise, Bloom, Pixelate, Dither, Vignette, Chromatic aberration, Frame text overlay).
   - Można łączyć wiele filtrów jednocześnie (stack warstw).
   - Akcje: Reset · Randomize · Download PNG · Nowe ujęcie.
3. **404 / błąd** — spójny stylowo (NO SIGNAL).

## Filtry — jak działają technicznie

Wszystko renderowane na `<canvas>` przez WebGL (biblioteka `regl` lub czyste WebGL2) — jeden pass łączący warstwy przez shadery GLSL:
- **VHS-84**: chromatic aberration + scanlines + vertical jitter + tape noise + lekkie color bleed.
- **GLITCH.CORE**: pixel sort (posortowane wiersze/kolumny pikseli po jasności) + block displacement + RGB split.
- **NEON CITY**: threshold + bloom + duotone (magenta/cyan) + edge glow.
- **8BIT DREAM**: pixelate (downscale) + kwantyzacja koloru do palety NES/GameBoy.
- **DITHER**: Bayer/Floyd-Steinberg dithering w monochromie lub duotone.
- **HOLO**: interlaced scanlines + tęczowy shift + transparency shimmer.
- **CRT DECAY**: barrel distortion + phosphor mask + rolling bar.
- **PIXEL SORT** i **RGB SHIFT** jako samodzielne, minimalistyczne warianty.

Każdy filtr ma zestaw parametrów sterowanych suwakami; parametry przekazywane jako uniformy do shadera. Podgląd na żywo używa tego samego shadera co eksport — spójność WYSIWYG.

## Źródła zdjęć

- `getUserMedia({ video: { facingMode } })` do kamery, z przełącznikiem przód/tył.
- Fallback / drugi tryb: `<input type="file" accept="image/*">` + drag & drop.
- Przechwycenie klatki: rysowanie bieżącej klatki video na canvas → shader → PNG.
- Wszystko lokalne w przeglądarce; brak uploadu na serwer, brak Lovable Cloud.

## Stack techniczny

- TanStack Start (obecny szkielet) — czysto frontendowo, bez server functions.
- Trasy:
  - `/` — Capture (główny wizjer + wybór filtra).
  - `/edit` — Edytor przechwyconego / wgranego zdjęcia (stan przekazywany przez zustand store, bo obraz to Blob/ImageBitmap, nie URL).
  - `__root.tsx` — meta (title „Glitchlab — cyberpunk photo lab", opis, og), font `<link>`, globalne overlaye scanlines.
- Stan: mały `zustand` store (aktywne zdjęcie, aktywny filtr, parametry warstw).
- Renderer: `regl` + własne shadery GLSL w `src/lib/filters/*.glsl.ts`.
- UI: shadcn (Slider, Toggle, Button, Tabs) mocno przestylowane pod cyberdeck (semantic tokens w `src/styles.css`, żadnych hardkodowanych kolorów w komponentach).
- Fonty: `<link>` do Google Fonts w `__root.tsx` (JetBrains Mono + Barlow Condensed), rejestracja `--font-*` w `@theme`.
- Motion: `motion/react` do transition „channel switch" i pulsów HUD.

## Szczegóły techniczne (dla dev)

```text
src/
  routes/
    __root.tsx              # head, fonts, scanline overlay
    index.tsx               # Capture screen
    edit.tsx                # Edit screen
  components/
    Viewfinder.tsx          # <canvas> + HUD overlay
    ShutterButton.tsx
    FilterCarousel.tsx      # kanały z miniaturami
    LayerMixer.tsx          # suwaki + toggle warstw
    HudFrame.tsx            # REC, timecode, sygnał
  lib/
    camera.ts               # getUserMedia + facingMode toggle
    renderer.ts             # regl init, render loop, capture()
    filters/
      index.ts              # rejestr filtrów + presety parametrów
      vhs.ts, glitch.ts, neon.ts, pixel8.ts, dither.ts, holo.ts, crt.ts
    download.ts             # canvas -> blob -> save-as PNG
  store/
    session.ts              # zustand: activePhoto, filter, params
  styles.css                # tokeny cyberdeck + custom utilities (scanlines, glitch-text)
```

Uwaga na uprawnienia kamery: pierwsze wejście pokazuje pełnoekranowy „NO SIGNAL — grant camera access" z przyciskiem, który wywołuje `getUserMedia`. Jeśli użytkownik odmówi, tryb upload nadal działa.

Bez Lovable Cloud, bez `createServerFn`, bez route'ów API — czysta aplikacja klientowa.

## Poza zakresem (na później)

Konto, prywatna galeria w chmurze, udostępnianie linkiem, presety zapisywane między sesjami, filtry wideo (nagrywanie), AI-owe efekty przez Gateway. Do dodania w kolejnych iteracjach.
