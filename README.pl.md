<div align="center">

<img src="android/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png" width="96" alt="">

# GLITCHLAB

**Zamień każde zdjęcie w rozstrojony, neonowy artefakt: filtry VHS, glitch, neon i 8-bit na żywo z kamery.**

[🇬🇧 English](README.md) · 🇵🇱 Polski

[![CI](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml/badge.svg)](https://github.com/pi0trdotsys/GLITCHLAB/actions/workflows/ci.yml)
[![Wydanie](https://img.shields.io/github/v/release/pi0trdotsys/GLITCHLAB)](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest)
![Android 7+](https://img.shields.io/badge/Android-7%2B-3DDC84?logo=android&logoColor=white)
[![Licencja](https://img.shields.io/github/license/pi0trdotsys/GLITCHLAB)](LICENSE)

[**Pobierz**](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest) · [Lista zmian](CHANGELOG.md) · [Zgłoś problem](https://github.com/pi0trdotsys/GLITCHLAB/issues)

</div>

GLITCHLAB to cyberpunkowe laboratorium zdjęć na Androida i do przeglądarki. Skieruj kamerę albo wybierz zdjęcie, ustaw kanał, pociągnij za spust, a potem wyginaj obraz dalej w mikserze. Wszystko dzieje się na Twoim urządzeniu: bez konta, bez serwera i bez wysyłania.

## Zrzuty ekranu

| GLITCH.CORE | NEON.CITY | Ekran edycji |
| --- | --- | --- |
| <img src="docs/screenshots/pl/app-mobile.png" width="240" alt="Ekran główny z obrazem miasta rozerwanym przez kanał GLITCH.CORE"> | <img src="docs/screenshots/pl/app-mobile-neon.png" width="240" alt="Ten sam obraz w kanale NEON.CITY"> | <img src="docs/screenshots/pl/app-mobile-edit.png" width="240" alt="Ekran edycji na telefonie: obraz z efektem, kanały i suwaki miksera"> |

<p align="center">
  <img src="docs/screenshots/pl/app-desktop.png" width="760" alt="Ekran edycji w przeglądarce: po lewej obraz, po prawej suwaki miksera"><br>
  <sub>Ekran edycji w przeglądarce: każdy kanał to punkt wyjścia dla miksera.</sub>
</p>

<details>
<summary><b>Wszystkie kanały na tym samym obrazie</b></summary>
<br>

| CLEAN.RAW | VHS-84 | GLITCH.CORE |
| --- | --- | --- |
| <img src="docs/screenshots/filter-00-clean.png" width="240" alt="CLEAN.RAW: oryginalny obraz"> | <img src="docs/screenshots/filter-01-vhs84.png" width="240" alt="VHS-84: szum taśmy i linie ekranu"> | <img src="docs/screenshots/filter-02-glitchcore.png" width="240" alt="GLITCH.CORE: przesunięte bloki i rozdzielone kolory"> |
| **NEON.CITY** | **8BIT.DREAM** | **DITHER.MONO** |
| <img src="docs/screenshots/filter-03-neoncity.png" width="240" alt="NEON.CITY: neonowe kolory"> | <img src="docs/screenshots/filter-04-8bit.png" width="240" alt="8BIT.DREAM: duże piksele i 16 kolorów"> | <img src="docs/screenshots/filter-05-dither.png" width="240" alt="DITHER.MONO: wzór z kropek"> |
| **HOLO.SHIFT** | **CRT.DECAY** | **RGB.SHIFT** |
| <img src="docs/screenshots/filter-06-holo.png" width="240" alt="HOLO.SHIFT: tęczowe kolory"> | <img src="docs/screenshots/filter-07-crt.png" width="240" alt="CRT.DECAY: stary wypukły ekran"> | <img src="docs/screenshots/filter-08-rgbshift.png" width="240" alt="RGB.SHIFT: rozsunięte kanały czerwony, zielony i niebieski"> |

</details>

## Funkcje

- **Podgląd na żywo**: filtry działają na obrazie z kamery, zanim zrobisz zdjęcie. Możesz też wgrać zdjęcie z galerii.
- **Dziewięć kanałów**: CLEAN.RAW, VHS-84, GLITCH.CORE, NEON.CITY, 8BIT.DREAM, DITHER.MONO, HOLO.SHIFT, CRT.DECAY i RGB.SHIFT.
- **Mikser z 13 suwakami**: warstwy nakładają się na siebie, od linii ekranu i szumu taśmy po krzywiznę CRT i zmianę barw.
- **CHAOS**: jeden przycisk, który ustawia wszystko losowo, gdy nie wiesz, czego chcesz.
- **Eksport PNG**: zapisany obraz przechodzi przez ten sam renderer co podgląd, więc dostajesz to, co widziałeś.
- **Prywatność od początku**: zdjęcia nie opuszczają urządzenia, chyba że sam udostępnisz eksport.
- **Po polsku i po angielsku**: aplikacja bierze język z telefonu, a w sekcji **Język** wybierzesz go sam.
- **Aktualizacje z wnętrza aplikacji na Androidzie**: aplikacja znajduje nową wersję, wypisuje wszystkie zmiany i instaluje ją po Twoim potwierdzeniu.

## Jak zacząć

### Instalacja

1. Na telefonie z Androidem 7.0 lub nowszym pobierz plik `.apk` z [najnowszego wydania](https://github.com/pi0trdotsys/GLITCHLAB/releases/latest).
2. Otwórz go i zezwól na instalację z tego źródła, gdy Android o to zapyta.
3. Uruchom GLITCHLAB i zezwól na dostęp do kamery albo od razu wgraj zdjęcie z galerii.

### Aktualizacja

Plik pobierasz raz. Od wersji 1.1.0 aplikacja sama bierze nowe wersje z [wydań](https://github.com/pi0trdotsys/GLITCHLAB/releases) tego repozytorium. Sprawdza je po otwarciu, najwyżej co 6 godzin. Raz na dobę sprawdza też w tle, także gdy nikt jej nie otwiera, i wysyła jedno powiadomienie na wersję: z listą zmian i przyciskiem **Zaktualizuj**. Powiadomienia wyłączysz przełącznikiem w sekcji **Aktualizacje**. Przed instalacją upewnia się, że plik jest dokładnie tym, który tu opublikowano, jest nowszy i ma podpis tym samym kluczem. Możesz też sprawdzić ręcznie i przeczytać historię zmian w sekcji **Aktualizacje** na dole ekranu głównego.

### Budowanie ze źródeł

```bash
bun install
bun run dev     # w przeglądarce
bun run apk     # debugowy APK, w android/app/build/outputs/apk/debug/
```

Do zbudowania APK potrzebne są JDK 21 i Android SDK 36.

## Jak używać

1. Podaj obraz: `WŁĄCZ KAMERĘ` to podgląd na żywo, a `WGRAJ ZDJĘCIE` wgrywa zdjęcie.
2. Wybierz kanał z paska na dole.
3. Dotknij spustu, dostrój suwaki (albo wciśnij `CHAOS`) i zapisz przez `ZAPISZ PNG`. Na Androidzie otworzy się menu udostępniania, w którym wybierasz, dokąd trafi obraz.

## Prywatność

Zdjęcia są przetwarzane na urządzeniu przez WebGL. Aplikacja łączy się z internetem tylko z:

- **Google Fonts**, po kroje pisma,
- **GitHubem**, na Androidzie, po publiczną listę wydań i nową wersję.

Filtry i eksport działają bez połączenia.

## Technologie

- TypeScript, React 19, TanStack Start i Router, Vite
- Tailwind CSS 4, Radix UI
- WebGL dla wszystkich filtrów
- Capacitor 8 z natywną częścią Androida w Javie; wtyczki Filesystem i Share

## Dla deweloperów

| Gdzie | Co |
| --- | --- |
| `src/lib/renderer.ts` | renderer WebGL, wspólny dla podglądu i eksportu |
| `src/lib/filters.ts` | kanały i suwaki miksera |
| `src/routes/index.tsx` | ekran główny: kamera, kanały, spust |
| `src/routes/edit.tsx` | ekran edycji: mikser i eksport |
| `android/` | powłoka Androida, aktualizacje z wnętrza aplikacji |

`bun run lint` sprawdza kod, `bun run test` pilnuje, żeby każdy tekst był w obu językach, a `bun run build` buduje wersję web. Projekt jest połączony z [Lovable](https://lovable.dev): nie przepisuj opublikowanej historii Gita (zobacz [AGENTS.md](AGENTS.md)).

## Status projektu

Aktywny.

## Licencja

MIT, zobacz [LICENSE](LICENSE).
