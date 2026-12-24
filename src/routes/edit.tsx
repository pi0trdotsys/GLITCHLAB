import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import { ArrowLeft, Dice5, Download, RotateCcw } from "lucide-react";

import { AppUpdateDialog } from "@/components/app-update";
import { FilterCarousel } from "@/components/FilterCarousel";
import { HudFrame } from "@/components/HudFrame";
import { LayerMixer } from "@/components/LayerMixer";
import { Viewfinder, type ViewfinderHandle } from "@/components/Viewfinder";
import { useUpdateBusy } from "@/lib/app-update";
import { downloadCanvas, timestamp } from "@/lib/download";
import { getFilter } from "@/lib/filters";
import { translate, useLanguage, useTitle } from "@/lib/i18n";
import { useSession } from "@/store/session";

export const Route = createFileRoute("/edit")({
  head: () => ({
    meta: [
      { title: "EDIT · GLITCHLAB" },
      {
        name: "description",
        content: "Stack VHS, glitch, neon, and 8-bit layers on your capture and export a PNG.",
      },
    ],
  }),
  component: EditScreen,
});

function EditScreen() {
  const { t, polish } = useLanguage();
  useTitle("titleEdit");
  const navigate = useNavigate();
  const captured = useSession((s) => s.captured);
  const params = useSession((s) => s.params);
  const filterId = useSession((s) => s.filterId);
  const setFilterId = useSession((s) => s.setFilterId);
  const setParam = useSession((s) => s.setParam);
  const resetParams = useSession((s) => s.resetParams);
  const randomize = useSession((s) => s.randomize);

  const preset = getFilter(filterId);
  const handleRef = useRef<ViewfinderHandle | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);
  // Match the preview box to the captured photo so it fits the screen without
  // letterboxing (portrait phone shots no longer sit in a tiny landscape strip).
  const [dims, setDims] = useState({ w: 4, h: 3 });

  useEffect(() => {
    if (!captured) {
      navigate({ to: "/", replace: true });
      return;
    }
    setDims({ w: captured.naturalWidth || 4, h: captured.naturalHeight || 3 });
  }, [captured, navigate]);

  const onDownload = useCallback(async () => {
    const canvas = canvasWrapRef.current?.querySelector("canvas") as HTMLCanvasElement | null;
    if (!canvas || exporting) return;
    setExporting(true);
    try {
      await downloadCanvas(canvas, `glitchlab-${preset.id}-${timestamp()}.png`);
      toast.success(translate("saved"));
    } catch {
      toast.error(translate("exportFailed"));
    } finally {
      setExporting(false);
    }
  }, [preset.id, exporting]);

  // The photo lives only in memory, and an update closes the app.
  useUpdateBusy(!!captured);

  if (!captured) return null;

  return (
    <div className="grain-bg scanline-overlay relative min-h-dvh">
      <Toaster theme="dark" position="top-center" />
      <AppUpdateDialog polish={polish} quiet />

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 border border-border/70 bg-card/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.25em] hover:border-primary hover:text-glow-magenta"
        >
          <ArrowLeft className="h-4 w-4" />
          {t("newShot")}
        </Link>
        <div className="hidden sm:block">
          <span className="font-display text-xl font-extrabold uppercase tracking-tight text-glow-magenta">
            GLITCHLAB
          </span>
          <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            /edit
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetParams}
            className="inline-flex items-center gap-2 border border-border/70 bg-card/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.25em] hover:border-primary hover:text-glow-magenta"
          >
            <RotateCcw className="h-4 w-4" />
            {t("reset")}
          </button>
          <button
            type="button"
            onClick={randomize}
            className="inline-flex items-center gap-2 border border-border/70 bg-card/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.25em] hover:border-primary hover:text-glow-magenta"
          >
            <Dice5 className="h-4 w-4" />
            {t("chaos")}
          </button>
          <button
            type="button"
            onClick={onDownload}
            disabled={exporting}
            className="inline-flex items-center gap-2 border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] disabled:opacity-60"
            style={{
              borderColor: "var(--neon-magenta)",
              color: "var(--background)",
              background: "var(--neon-magenta)",
              boxShadow: "0 0 20px -4px var(--neon-magenta)",
            }}
          >
            <Download className="h-4 w-4" />
            {exporting ? t("saving") : t("exportPng")}
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-4 px-3 pb-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section
          ref={canvasWrapRef}
          className="crt-glow relative mx-auto w-full max-w-full self-start overflow-hidden border-2 border-border/60 bg-black"
          style={{
            aspectRatio: `${dims.w} / ${dims.h}`,
            maxWidth: `calc((100dvh - 9rem) * ${dims.w} / ${dims.h})`,
          }}
        >
          <Viewfinder source={captured} params={params} onReady={(h) => (handleRef.current = h)} />
          <HudFrame channel={preset.channel} filterName={preset.name} status={t("statusEdit")} />
        </section>

        <aside className="flex flex-col gap-3">
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              <span>▸ {t("channel")}</span>
              <span className="text-glow-cyan">{preset.channel}</span>
            </div>
            <FilterCarousel activeId={filterId} onSelect={setFilterId} />
          </div>
          <div>
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              <span>▸ {t("mixer")}</span>
              <span>{t("layers")}</span>
            </div>
            <LayerMixer params={params} onChange={setParam} />
          </div>
        </aside>
      </main>
    </div>
  );
}
