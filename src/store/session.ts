import { create } from "zustand";
import { DEFAULT_PARAMS, FILTERS, type FilterParams } from "@/lib/filters";

type SessionState = {
  captured: HTMLImageElement | null;
  setCaptured: (img: HTMLImageElement | null) => void;

  filterId: string;
  params: FilterParams;
  setFilterId: (id: string) => void;
  setParam: <K extends keyof FilterParams>(k: K, v: FilterParams[K]) => void;
  resetParams: () => void;
  randomize: () => void;
};

function pickFilterParams(id: string): FilterParams {
  const f = FILTERS.find((x) => x.id === id) ?? FILTERS[0];
  return { ...f.params };
}

export const useSession = create<SessionState>((set, get) => ({
  captured: null,
  setCaptured: (img) => set({ captured: img }),

  filterId: "vhs84",
  params: pickFilterParams("vhs84"),

  setFilterId: (id) => set({ filterId: id, params: pickFilterParams(id) }),
  setParam: (k, v) => set({ params: { ...get().params, [k]: v } }),
  resetParams: () => set({ params: pickFilterParams(get().filterId) }),
  randomize: () =>
    set({
      params: {
        ...DEFAULT_PARAMS,
        intensity: 1,
        rgbSplit: Math.random() * 0.7,
        scanlines: Math.random() * 0.7,
        noise: Math.random() * 0.5,
        pixelate: Math.random() < 0.4 ? Math.random() * 0.6 : 0,
        posterize: Math.random() < 0.5 ? Math.random() * 0.8 : 0,
        bloom: Math.random() * 0.5,
        vignette: Math.random() * 0.6,
        barrel: Math.random() < 0.3 ? Math.random() * 0.6 : 0,
        glitch: Math.random() < 0.5 ? Math.random() * 0.8 : 0,
        dither: Math.random() < 0.3 ? Math.random() * 0.9 : 0,
        duotone: Math.random() < 0.4 ? 1 : 0,
        hueShift: Math.random() < 0.5 ? Math.random() : 0,
      },
    }),
}));
