// Polish and English. The app follows the phone (Polish on a Polish phone, English on any other) unless the user
// chooses a language. In the Android app the choice is kept by the native side (AppLanguage.kt), because Android's
// own settings show it too; in a browser it is kept in localStorage.
import { useEffect, useSyncExternalStore } from "react";
import { Capacitor, registerPlugin } from "@capacitor/core";

const en = {
  title: "GLITCHLAB — cyberpunk photo lab",
  titleEdit: "EDIT · GLITCHLAB",
  titleLost: "NO SIGNAL — GLITCHLAB",
  deck: "photo deck",
  slogan: "pick a channel · point · pull trigger",
  upload: "UPLOAD",
  camera: "CAMERA",
  rear: "REAR",
  front: "FRONT",
  resetFx: "RESET FX",
  chaos: "CHAOS",
  channels: "CHANNELS",
  swipe: "SWIPE ↔ TO TUNE",
  local: "LOCAL RENDER · WEBGL · NO UPLOAD",
  noSignal: "NO SIGNAL",
  noSignalText:
    "Grant camera access to feed the deck, or drop in an existing image to start mutating.",
  startCamera: "START CAMERA",
  uploadPhoto: "UPLOAD PHOTO",
  capture: "CAPTURE",
  captureFrame: "Capture frame",
  cameraUnavailable: "This browser has no access to a camera.",
  cameraDenied: "Camera access was denied.",
  cameraMissing: "No camera found.",
  cameraFailed: "The camera could not be started.",
  imageFailed: "Could not load the image.",
  newShot: "NEW SHOT",
  reset: "RESET",
  exportPng: "EXPORT PNG",
  saving: "SAVING…",
  saved: "PNG saved.",
  exportFailed: "Export failed.",
  shareTitle: "Save or share the PNG",
  channel: "CHANNEL",
  mixer: "MIXER",
  layers: "13 LAYERS",
  statusRec: "REC",
  statusEdit: "EDIT",
  signal: "SIGNAL",
  lost: "NO SIGNAL · CH-404 · SIGNAL LOST",
  lostText:
    "The channel you tuned to isn't broadcasting. Return to the deck to pick up a live feed.",
  retune: "RETUNE TO CH-00",
  tag_clean: "no filter",
  tag_vhs84: "tape decay",
  tag_glitchcore: "signal loss",
  tag_neoncity: "midnight glow",
  tag_pixel8: "16 colors",
  tag_dither: "bayer 4x4",
  tag_holo: "rainbow leak",
  tag_crt: "phosphor burn",
  tag_rgbshift: "misaligned",
  param_intensity: "INTENSITY",
  help_intensity: "global effect mix",
  param_rgbSplit: "RGB SPLIT",
  help_rgbSplit: "chromatic aberration",
  param_scanlines: "SCANLINES",
  help_scanlines: "CRT bars",
  param_noise: "TAPE NOISE",
  help_noise: "analog grain",
  param_pixelate: "PIXELATE",
  help_pixelate: "block size",
  param_posterize: "POSTERIZE",
  help_posterize: "color steps",
  param_bloom: "BLOOM",
  help_bloom: "highlight glow",
  param_vignette: "VIGNETTE",
  help_vignette: "edge darkening",
  param_barrel: "BARREL",
  help_barrel: "CRT curvature",
  param_glitch: "GLITCH",
  help_glitch: "block displacement",
  param_dither: "DITHER",
  help_dither: "bayer pattern",
  param_duotone: "DUOTONE",
  help_duotone: "neon color remap",
  param_hueShift: "HUE SHIFT",
  help_hueShift: "spectrum rotate",
  language: "Language",
  languageSystem: "Same as phone",
  notFound: "Page not found",
  notFoundText: "The page you're looking for doesn't exist or has been moved.",
  goHome: "Go home",
  failed: "This page didn't load",
  failedText: "Something went wrong on our end. You can try refreshing or head back home.",
  tryAgain: "Try again",
};

export type TextKey = keyof typeof en;

const pl: Record<TextKey, string> = {
  title: "GLITCHLAB — cyberpunkowe laboratorium zdjęć",
  titleEdit: "EDYCJA · GLITCHLAB",
  titleLost: "BRAK SYGNAŁU — GLITCHLAB",
  deck: "foto lab",
  slogan: "wybierz kanał · wyceluj · pociągnij za spust",
  upload: "WGRAJ",
  camera: "KAMERA",
  rear: "TYŁ",
  front: "PRZÓD",
  resetFx: "RESET FX",
  chaos: "CHAOS",
  channels: "KANAŁY",
  swipe: "PRZESUŃ ↔ I STRÓJ",
  local: "OBRAZ ZOSTAJE U CIEBIE · WEBGL",
  noSignal: "BRAK SYGNAŁU",
  noSignalText: "Zezwól na dostęp do kamery albo wgraj gotowe zdjęcie i zacznij je przerabiać.",
  startCamera: "WŁĄCZ KAMERĘ",
  uploadPhoto: "WGRAJ ZDJĘCIE",
  capture: "ZDJĘCIE",
  captureFrame: "Zrób zdjęcie",
  cameraUnavailable: "Ta przeglądarka nie ma dostępu do kamery.",
  cameraDenied: "Brak zgody na dostęp do kamery.",
  cameraMissing: "Nie znaleziono kamery.",
  cameraFailed: "Nie udało się włączyć kamery.",
  imageFailed: "Nie udało się wczytać zdjęcia.",
  newShot: "NOWE",
  reset: "RESET",
  exportPng: "ZAPISZ PNG",
  saving: "ZAPISUJĘ…",
  saved: "PNG zapisany.",
  exportFailed: "Nie udało się zapisać.",
  shareTitle: "Zapisz lub udostępnij PNG",
  channel: "KANAŁ",
  mixer: "MIKSER",
  layers: "13 WARSTW",
  statusRec: "REC",
  statusEdit: "EDYCJA",
  signal: "SYGNAŁ",
  lost: "BRAK SYGNAŁU · CH-404",
  lostText: "Ten kanał nic nie nadaje. Wróć na główny ekran, żeby złapać obraz.",
  retune: "WRÓĆ NA CH-00",
  tag_clean: "bez filtra",
  tag_vhs84: "zużyta taśma",
  tag_glitchcore: "utrata sygnału",
  tag_neoncity: "blask północy",
  tag_pixel8: "16 kolorów",
  tag_dither: "bayer 4x4",
  tag_holo: "tęczowy przeciek",
  tag_crt: "wypalony ekran",
  tag_rgbshift: "rozjechany",
  param_intensity: "MOC",
  help_intensity: "siła wszystkich efektów",
  param_rgbSplit: "ROZSZCZEP RGB",
  help_rgbSplit: "aberracja barw",
  param_scanlines: "LINIE",
  help_scanlines: "paski CRT",
  param_noise: "SZUM TAŚMY",
  help_noise: "analogowe ziarno",
  param_pixelate: "PIKSELE",
  help_pixelate: "wielkość bloków",
  param_posterize: "POSTERYZACJA",
  help_posterize: "liczba barw",
  param_bloom: "POŚWIATA",
  help_bloom: "blask świateł",
  param_vignette: "WINIETA",
  help_vignette: "ciemne brzegi",
  param_barrel: "WYPUKŁOŚĆ",
  help_barrel: "krzywizna CRT",
  param_glitch: "GLITCH",
  help_glitch: "przesunięte bloki",
  param_dither: "DITHERING",
  help_dither: "wzór Bayera",
  param_duotone: "DWA KOLORY",
  help_duotone: "neonowe barwy",
  param_hueShift: "BARWY",
  help_hueShift: "obrót widma",
  language: "Język",
  languageSystem: "Jak w telefonie",
  notFound: "Nie ma takiej strony",
  notFoundText: "Strona, której szukasz, nie istnieje albo została przeniesiona.",
  goHome: "Strona główna",
  failed: "Strona się nie wczytała",
  failedText: "Coś poszło nie tak po naszej stronie. Odśwież stronę albo wróć na główną.",
  tryAgain: "Spróbuj ponownie",
};

export const texts = { en, pl };

export type LanguageChoice = "system" | "pl" | "en";

interface Language {
  choice: LanguageChoice;
  polish: boolean;
}

interface LanguagePlugin {
  getLanguage(): Promise<Language>;
  setLanguage(options: { choice: LanguageChoice }): Promise<Language>;
}

const Native = registerPlugin<LanguagePlugin>("AppLanguage");
const KEY = "glitchlab-language";

/** Polish for a Polish phone or a Polish choice, English for everything else. */
export function isPolish(choice: LanguageChoice, phone: string): boolean {
  return choice === "system" ? phone.toLowerCase().split("-")[0] === "pl" : choice === "pl";
}

/** The server doesn't know the phone, so its page is in English until the browser takes over. */
const onServer: Language = { choice: "system", polish: false };

let current: Language | null = null;
const listeners = new Set<() => void>();

function saved(): LanguageChoice {
  try {
    const value = localStorage.getItem(KEY);
    return value === "pl" || value === "en" ? value : "system";
  } catch {
    return "system"; // storage switched off in the browser
  }
}

function read(): Language {
  if (!current) {
    const choice = saved();
    current = { choice, polish: isPolish(choice, navigator.language) };
  }
  return current;
}

function apply(next: Language) {
  try {
    localStorage.setItem(KEY, next.choice);
  } catch {
    // The choice then lasts until the page is closed.
  }
  if (current?.choice === next.choice && current.polish === next.polish) return;
  current = next;
  listeners.forEach((listener) => listener());
}

/** The language can also be changed in the phone's settings, so it is read again on every return to the app. */
function askNative() {
  if (document.hidden) return;
  Native.getLanguage()
    .then(({ choice, polish }) => apply({ choice, polish }))
    .catch(() => {
      // Plugin missing: the language of the WebView stays.
    });
}

function subscribe(listener: () => void) {
  if (listeners.size === 0 && Capacitor.isNativePlatform()) {
    askNative();
    document.addEventListener("visibilitychange", askNative);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) document.removeEventListener("visibilitychange", askNative);
  };
}

export function chooseLanguage(choice: LanguageChoice) {
  if (Capacitor.isNativePlatform()) {
    void Native.setLanguage({ choice }).then(({ polish }) => apply({ choice, polish }));
  } else {
    apply({ choice, polish: isPolish(choice, navigator.language) });
  }
}

/** For code outside React. A component uses `useLanguage`, so that it changes together with the language. */
export function translate(key: TextKey): string {
  return texts[read().polish ? "pl" : "en"][key];
}

export function useLanguage() {
  const { choice, polish } = useSyncExternalStore(subscribe, read, () => onServer);
  return { choice, polish, t: (key: TextKey) => texts[polish ? "pl" : "en"][key] };
}

/** The title of the browser tab. The one from the route is in English, for the server and for search engines. */
export function useTitle(key: TextKey) {
  const { t } = useLanguage();
  const title = t(key);
  useEffect(() => {
    document.title = title;
  }, [title]);
}
