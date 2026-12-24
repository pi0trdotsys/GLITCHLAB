import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { toast, Toaster } from "sonner";
import { Camera, Upload, RefreshCw, SwitchCamera, Zap } from "lucide-react";

import { AppUpdateCard, AppUpdateDialog } from "@/components/app-update";
import { StudioBadge } from "@/components/StudioBadge";
import { FilterCarousel } from "@/components/FilterCarousel";
import { HudFrame } from "@/components/HudFrame";
import { LanguageCard } from "@/components/LanguageCard";
import { ShutterButton } from "@/components/ShutterButton";
import { Viewfinder, type ViewfinderHandle } from "@/components/Viewfinder";
import { cameraProblem, loadImageFromFile, startCamera, type CameraHandle } from "@/lib/camera";
import { getFilter } from "@/lib/filters";
import { translate, useLanguage, useTitle, type TextKey } from "@/lib/i18n";
import { useSession } from "@/store/session";

export const Route = createFileRoute("/")({
  component: CaptureScreen,
});

type Mode = "camera" | "upload" | "idle";

function CaptureScreen() {
  const { t, polish } = useLanguage();
  useTitle("title");
  const navigate = useNavigate();
  const filterId = useSession((s) => s.filterId);
  const params = useSession((s) => s.params);
  const setFilterId = useSession((s) => s.setFilterId);
  const setCaptured = useSession((s) => s.setCaptured);

  const preset = getFilter(filterId);

  const [mode, setMode] = useState<Mode>("idle");
  const [cam, setCam] = useState<CameraHandle | null>(null);
  const [uploaded, setUploaded] = useState<HTMLImageElement | null>(null);
  const [facing, setFacing] = useState<"user" | "environment">("environment");
  const [error, setError] = useState<TextKey | null>(null);
  const [flashing, setFlashing] = useState(false);

  const handleRef = useRef<ViewfinderHandle | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const requestCamera = useCallback(
    async (which: "user" | "environment") => {
      setError(null);
      try {
        // Stop existing before starting a new one.
        if (cam) cam.stop();
        const handle = await startCamera(which);
        setCam(handle);
        setUploaded(null);
        setMode("camera");
        setFacing(which);
      } catch (e) {
        const problem = cameraProblem(e);
        setError(problem);
        toast.error(translate(problem));
      }
    },
    [cam],
  );

  useEffect(() => {
    return () => {
      cam?.stop();
    };
  }, [cam]);

  const onFile = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      try {
        const img = await loadImageFromFile(file);
        if (cam) cam.stop();
        setCam(null);
        setUploaded(img);
        setMode("upload");
      } catch {
        toast.error(translate("imageFailed"));
      }
    },
    [cam],
  );

  const capture = useCallback(() => {
    const h = handleRef.current;
    if (!h) return;
    const img = h.capture();
    if (!img) return;
    setFlashing(true);
    window.setTimeout(() => setFlashing(false), 220);
    img.onload = () => {
      setCaptured(img);
      navigate({ to: "/edit" });
    };
  }, [navigate, setCaptured]);

  const source: HTMLVideoElement | HTMLImageElement | null =
    mode === "camera" ? (cam?.video ?? null) : mode === "upload" ? uploaded : null;

  // Front (selfie) camera should read as a mirror; rear camera and uploads stay as-is.
  const mirror = mode === "camera" && facing === "user";

  return (
    <div className="grain-bg scanline-overlay relative min-h-dvh">
      <Toaster theme="dark" position="top-center" />

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-extrabold uppercase tracking-tight text-glow-magenta sm:text-3xl">
            GLITCHLAB
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            {t("deck")}
          </span>
        </div>
        <div className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground sm:block">
          //&nbsp;{t("slogan")}
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-4 px-3 pb-32 sm:px-6">
        {/* Viewfinder */}
        <section className="crt-glow relative aspect-[4/3] w-full overflow-hidden border-2 border-border/60 bg-black sm:aspect-video">
          {source ? (
            <>
              <Viewfinder
                source={source}
                params={params}
                mirror={mirror}
                onReady={(h) => (handleRef.current = h)}
              />
              <HudFrame channel={preset.channel} filterName={preset.name} status={t("statusRec")} />
              {flashing && (
                <div
                  className="pointer-events-none absolute inset-0 z-40"
                  style={{ background: "var(--foreground)", opacity: 0.85 }}
                />
              )}
            </>
          ) : (
            <NoSignalPanel
              error={error && t(error)}
              onStartCamera={() => requestCamera("environment")}
              onUpload={() => fileInputRef.current?.click()}
            />
          )}
        </section>

        {/* Controls row */}
        <section className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <IconButton
              onClick={() => fileInputRef.current?.click()}
              label={t("upload")}
              icon={<Upload className="h-4 w-4" />}
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
            {mode !== "camera" && (
              <IconButton
                onClick={() => requestCamera("environment")}
                label={t("camera")}
                icon={<Camera className="h-4 w-4" />}
              />
            )}
            {mode === "camera" && (
              <IconButton
                onClick={() => requestCamera(facing === "user" ? "environment" : "user")}
                label={facing === "user" ? t("rear") : t("front")}
                icon={<SwitchCamera className="h-4 w-4" />}
              />
            )}
          </div>

          <div className="flex items-center justify-center pb-6">
            <ShutterButton onClick={capture} disabled={!source} />
          </div>

          <div className="flex items-center justify-end gap-2">
            <IconButton
              onClick={() => useSession.getState().resetParams()}
              label={t("resetFx")}
              icon={<RefreshCw className="h-4 w-4" />}
            />
            <IconButton
              onClick={() => useSession.getState().randomize()}
              label={t("chaos")}
              icon={<Zap className="h-4 w-4" />}
            />
          </div>
        </section>

        {/* Filter channels */}
        <section>
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span>▸ {t("channels")}</span>
            <span>{t("swipe")}</span>
          </div>
          <FilterCarousel activeId={filterId} onSelect={setFilterId} />
        </section>

        {/* Only on this screen: on /edit the photo lives in memory and an update would lose it. */}
        <LanguageCard />
        <AppUpdateCard polish={polish} />
        <AppUpdateDialog polish={polish} />
        <StudioBadge className="font-mono tracking-widest text-muted-foreground" />
      </main>

      {/* Footer note */}
      <footer className="fixed inset-x-0 bottom-0 z-10 border-t border-border/50 bg-background/80 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground backdrop-blur sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-glow-cyan">▮ {t("local")}</span>
          <span>© {new Date().getFullYear()} · GLITCHLAB DECK</span>
        </div>
      </footer>
    </div>
  );
}

function IconButton({
  onClick,
  label,
  icon,
}: {
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 border border-border/70 bg-card/60 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground transition hover:border-primary hover:text-glow-magenta"
    >
      {icon}
      {label}
    </button>
  );
}

function NoSignalPanel({
  error,
  onStartCamera,
  onUpload,
}: {
  error: string | null;
  onStartCamera: () => void;
  onUpload: () => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 p-6 text-center">
      <div className="font-display text-4xl font-extrabold uppercase tracking-widest text-glow-magenta sm:text-6xl">
        {t("noSignal")}
      </div>
      <p className="max-w-sm font-mono text-[10px] uppercase leading-relaxed tracking-[0.25em] text-muted-foreground">
        {t("noSignalText")}
      </p>
      {error && (
        <p className="max-w-sm font-mono text-[10px] uppercase tracking-widest text-destructive">
          ! {error}
        </p>
      )}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onStartCamera}
          className="inline-flex items-center gap-2 border px-4 py-3 font-mono text-xs uppercase tracking-[0.3em] transition hover:bg-primary hover:text-primary-foreground"
          style={{ borderColor: "var(--neon-magenta)", color: "var(--neon-magenta)" }}
        >
          <Camera className="h-4 w-4" />
          {t("startCamera")}
        </button>
        <button
          type="button"
          onClick={onUpload}
          className="inline-flex items-center gap-2 border px-4 py-3 font-mono text-xs uppercase tracking-[0.3em] transition hover:bg-accent hover:text-accent-foreground"
          style={{ borderColor: "var(--neon-cyan)", color: "var(--neon-cyan)" }}
        >
          <Upload className="h-4 w-4" />
          {t("uploadPhoto")}
        </button>
      </div>
    </div>
  );
}
