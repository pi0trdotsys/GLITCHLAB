import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n";

export function HudFrame({
  channel,
  filterName,
  status,
}: {
  channel: string;
  filterName: string;
  status: string;
}) {
  const { t } = useLanguage();
  const [tc, setTc] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setTc((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const h = Math.floor(tc / 3600);
  const m = Math.floor((tc % 3600) / 60);
  const s = tc % 60;
  const fmt = (n: number) => String(n).padStart(2, "0");
  const timecode = `${fmt(h)}:${fmt(m)}:${fmt(s)}:${fmt((tc * 6) % 24)}`;

  return (
    <>
      <div className="pointer-events-none absolute inset-2 z-20">
        <div
          className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
        <div
          className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
        <div
          className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
        <div
          className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2"
          style={{ borderColor: "var(--neon-cyan)" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-3 top-3 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs">
        <div className="flex items-center gap-2">
          <span className="rec-dot inline-block h-2 w-2 rounded-full bg-destructive shadow-[0_0_10px_var(--destructive)]" />
          <span className="text-glow-magenta">{status}</span>
          <span className="text-muted-foreground">{timecode}</span>
        </div>
        <div className="text-glow-cyan">{channel}</div>
      </div>
      <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] sm:text-xs">
        <div className="text-glow-cyan">{filterName}</div>
        <div className="flex items-center gap-1 text-muted-foreground">
          <span>{t("signal")}</span>
          <span className="ml-1 flex gap-[2px]">
            {[1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="inline-block h-2 w-[3px]"
                style={{
                  background:
                    i <= 4
                      ? "var(--neon-green)"
                      : "color-mix(in oklab, var(--neon-green) 20%, transparent)",
                }}
              />
            ))}
          </span>
        </div>
      </div>
      <div className="scan-sweep" />
    </>
  );
}
