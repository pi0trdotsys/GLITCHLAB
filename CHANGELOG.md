# Zmiany

Te same opisy pokazuje aplikacja przed aktualizacją i po niej.

## 1.2.1 (2026-12-26)

- Opis zmian jest tylko w języku aplikacji. Wcześniej wersje opisane po polsku i po angielsku pokazywały oba opisy naraz, także w powiadomieniu.
- Zmiana języka nie kasuje już wczytanego zdjęcia ani zdjęcia, które właśnie edytujesz. Wcześniej ekran otwierał się wtedy od nowa.

### English

- The list of changes is only in the language of the app. Versions described in Polish and in English used to show both at once, also in the notification.
- Changing the language no longer discards the photo you have uploaded or are editing. The screen used to start again.

## 1.2.0 (2026-12-24)

- Nowy ekran startowy: przysłona się zamyka, a obraz z zakłóceniami wskakuje na miejsce. Na dole jest logo NullPointer Studio (Android 12 i nowsze).
- Ekran edycji mieści się na telefonie: zdjęcie nie ucieka już za prawą krawędź, a przycisk EXPORT PNG widać w całości.
- Aplikacja mówi po polsku i po angielsku: na telefonie z polskim językiem po polsku, na każdym innym po angielsku. W nowej sekcji „Język” na dole ekranu głównego możesz wybrać sam.
- Znak studia na dole ekranu głównego.
- Zegar i ikony na górnym pasku są białe także wtedy, gdy telefon jest w jasnym trybie. Wcześniej były czarne na ciemnym tle.
- Aplikacja raz na dobę sama sprawdza w tle, czy jest nowa wersja, i wysyła powiadomienie z listą zmian i przyciskiem „Zaktualizuj”. Przełącznik jest w sekcji „Aktualizacje”.

### English

- The app speaks Polish and English: Polish on a phone set to Polish, English on any other. You can choose for yourself in the new “Language” section at the bottom of the home screen.
- New start screen: the shutter closes and a glitched picture jumps into place. The NullPointer Studio logo is at the bottom (Android 12 and newer).
- The edit screen fits on a phone: the photo no longer runs off the right edge, and the whole EXPORT PNG button is visible.
- The studio mark is at the bottom of the home screen.
- The clock and the icons in the top bar stay white when the phone is in light mode. They used to be black on a dark background.
- Once a day the app checks in the background for a new version and sends a notification with the list of changes and an “Update” button. The switch is in the “Updates” section.

## 1.1.0 (2026-12-24)

- Aktualizacje z wnętrza aplikacji: GLITCHLAB znajduje nową wersję, wypisuje wszystkie zmiany i instaluje ją po Twoim potwierdzeniu.
- Sekcja „Aktualizacje” na dole ekranu głównego: zainstalowana wersja, sprawdzanie na żądanie i historia zmian.
- Numer wersji zgadza się z wydaniem. Wcześniej aplikacja zawsze podawała 1.0, więc Android nie odróżniał kolejnych wydań.
- Zaktualizowane biblioteki, w tym poprawka bezpieczeństwa.

## 0.1.2 (2026-07-21)

- Eksport PNG faktycznie zapisuje zdjęcie: otwiera się natywny arkusz udostępniania, z którego zapiszesz obraz w Zdjęciach lub Plikach (wcześniej pojawiał się tylko komunikat, bez zapisu).
- Widok wykonanego zdjęcia dopasowuje się do ekranu i proporcji kadru, więc pionowe zdjęcie nie jest już ściśnięte w wąskim poziomym pasku.

## 0.1.1 (2026-07-16)

- Nowa ikona aplikacji i ekran startowy (neonowa przysłona aparatu).
- Naprawiona orientacja obrazu: obraz pionowo jest poprawny, a przednia kamera daje lustrzane odbicie jak przy selfie.

## 0.1.0 (2026-07-11)

- Pierwsze wydanie: aplikacja na Androida, cała obróbka działa lokalnie na WebGL.
- Podgląd kamery na żywo (z przełącznikiem przód/tył) lub wgranie pliku; przy odmowie dostępu do kamery wgrywanie nadal działa.
- 9 kanałów filtrów i ręczny mikser warstw: RGB split, scanlines, noise, pixelate, posterize, bloom, vignette, barrel/CRT, glitch, dither, duotone, hue shift.
- CHAOS, RESET FX oraz eksport PNG z tym samym shaderem co w podglądzie.
