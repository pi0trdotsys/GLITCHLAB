// Filter presets. Each preset defines default values for a shared set of
// effect parameters. The same fragment shader consumes these — presets are
// just starting points that the user can then tweak in the edit view.

export type FilterParams = {
  intensity: number; // 0..1 global effect multiplier
  rgbSplit: number; // 0..1 chromatic aberration
  scanlines: number; // 0..1 scanline strength
  noise: number; // 0..1 tape/grain noise
  pixelate: number; // 0..1 => 1..64px pixel size
  posterize: number; // 0..1 => 2..16 color steps (0 disables)
  bloom: number; // 0..1
  vignette: number; // 0..1
  barrel: number; // 0..1 CRT distortion
  glitch: number; // 0..1 block displacement
  dither: number; // 0..1 bayer dither strength
  duotone: number; // 0/1-ish, blended
  hueShift: number; // 0..1 => 0..360deg
};

export const DEFAULT_PARAMS: FilterParams = {
  intensity: 1,
  rgbSplit: 0,
  scanlines: 0,
  noise: 0,
  pixelate: 0,
  posterize: 0,
  bloom: 0,
  vignette: 0,
  barrel: 0,
  glitch: 0,
  dither: 0,
  duotone: 0,
  hueShift: 0,
};

export type FilterId =
  "clean" | "vhs84" | "glitchcore" | "neoncity" | "pixel8" | "dither" | "holo" | "crt" | "rgbshift";

export type FilterPreset = {
  /** Its description is `tag_<id>` in i18n.ts. */
  id: FilterId;
  name: string;
  channel: string;
  accent: "magenta" | "cyan" | "green" | "amber";
  params: FilterParams;
};

const p = (over: Partial<FilterParams>): FilterParams => ({ ...DEFAULT_PARAMS, ...over });

export const FILTERS: FilterPreset[] = [
  {
    id: "clean",
    name: "CLEAN.RAW",
    channel: "CH-00",
    accent: "cyan",
    params: p({}),
  },
  {
    id: "vhs84",
    name: "VHS-84",
    channel: "CH-01",
    accent: "magenta",
    params: p({
      rgbSplit: 0.35,
      scanlines: 0.55,
      noise: 0.35,
      vignette: 0.4,
      bloom: 0.2,
      hueShift: 0.02,
    }),
  },
  {
    id: "glitchcore",
    name: "GLITCH.CORE",
    channel: "CH-02",
    accent: "magenta",
    params: p({
      rgbSplit: 0.55,
      glitch: 0.75,
      noise: 0.2,
      scanlines: 0.2,
    }),
  },
  {
    id: "neoncity",
    name: "NEON.CITY",
    channel: "CH-03",
    accent: "magenta",
    params: p({
      duotone: 1,
      bloom: 0.65,
      vignette: 0.45,
      rgbSplit: 0.1,
      posterize: 0.35,
    }),
  },
  {
    id: "pixel8",
    name: "8BIT.DREAM",
    channel: "CH-04",
    accent: "green",
    params: p({
      pixelate: 0.45,
      posterize: 0.6,
      scanlines: 0.15,
    }),
  },
  {
    id: "dither",
    name: "DITHER.MONO",
    channel: "CH-05",
    accent: "cyan",
    params: p({
      dither: 0.85,
      posterize: 0.9,
      pixelate: 0.15,
    }),
  },
  {
    id: "holo",
    name: "HOLO.SHIFT",
    channel: "CH-06",
    accent: "cyan",
    params: p({
      rgbSplit: 0.4,
      hueShift: 0.5,
      scanlines: 0.3,
      bloom: 0.35,
    }),
  },
  {
    id: "crt",
    name: "CRT.DECAY",
    channel: "CH-07",
    accent: "amber",
    params: p({
      barrel: 0.5,
      scanlines: 0.7,
      vignette: 0.55,
      noise: 0.2,
      bloom: 0.25,
    }),
  },
  {
    id: "rgbshift",
    name: "RGB.SHIFT",
    channel: "CH-08",
    accent: "magenta",
    params: p({
      rgbSplit: 0.9,
    }),
  },
];

/** The sliders of the mixer, in order. Their names are `param_<key>` and `help_<key>` in i18n.ts. */
export const PARAMS: (keyof FilterParams)[] = [
  "intensity",
  "rgbSplit",
  "scanlines",
  "noise",
  "pixelate",
  "posterize",
  "bloom",
  "vignette",
  "barrel",
  "glitch",
  "dither",
  "duotone",
  "hueShift",
];

export const getFilter = (id: string): FilterPreset =>
  FILTERS.find((f) => f.id === id) ?? FILTERS[0];
