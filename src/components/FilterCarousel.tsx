import { FILTERS, type FilterPreset } from "@/lib/filters";
import { useLanguage } from "@/lib/i18n";

const accentVar: Record<FilterPreset["accent"], string> = {
  magenta: "var(--neon-magenta)",
  cyan: "var(--neon-cyan)",
  green: "var(--neon-green)",
  amber: "var(--neon-amber)",
};

export function FilterCarousel({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent" />
      <div className="flex gap-2 overflow-x-auto px-2 pb-2 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {FILTERS.map((f) => {
          const active = f.id === activeId;
          const accent = accentVar[f.accent];
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => onSelect(f.id)}
              className="group relative flex min-w-[112px] shrink-0 flex-col items-start gap-1 border px-3 py-2 text-left transition sm:min-w-[132px]"
              style={{
                background: active
                  ? `color-mix(in oklab, ${accent} 12%, var(--card))`
                  : "var(--card)",
                borderColor: active
                  ? accent
                  : "color-mix(in oklab, var(--border) 100%, transparent)",
                boxShadow: active ? `0 0 18px -6px ${accent}` : "none",
              }}
            >
              <span
                className="font-mono text-[10px] tracking-[0.2em]"
                style={{ color: active ? accent : "var(--muted-foreground)" }}
              >
                {f.channel}
              </span>
              <span
                className="font-display text-lg font-extrabold uppercase leading-none tracking-wide"
                style={{ color: active ? accent : "var(--foreground)" }}
              >
                {f.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-muted-foreground">
                {t(`tag_${f.id}`)}
              </span>
              {active && (
                <span
                  className="absolute -right-[1px] -top-[1px] h-2 w-2"
                  style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
