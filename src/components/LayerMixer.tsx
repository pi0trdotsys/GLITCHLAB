import { PARAMS, type FilterParams } from "@/lib/filters";
import { useLanguage } from "@/lib/i18n";

export function LayerMixer({
  params,
  onChange,
}: {
  params: FilterParams;
  onChange: <K extends keyof FilterParams>(k: K, v: FilterParams[K]) => void;
}) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-3">
      {PARAMS.map((key) => {
        const label = t(`param_${key}`);
        const value = params[key];
        const pct = Math.round(value * 100);
        return (
          <div key={key} className="border border-border/60 bg-card/60 p-3">
            <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.25em]">
              <span className="text-glow-cyan">{label}</span>
              <span className="text-muted-foreground">
                {t(`help_${key}`)} · <span className="text-foreground">{pct}%</span>
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={value}
              onChange={(e) => onChange(key, Number(e.target.value) as never)}
              className="glitch-slider w-full"
              aria-label={label}
            />
          </div>
        );
      })}
      <style>{`
        .glitch-slider {
          appearance: none;
          height: 4px;
          background: linear-gradient(to right, var(--neon-magenta), var(--neon-cyan));
          outline: none;
          border-radius: 0;
        }
        .glitch-slider::-webkit-slider-thumb {
          appearance: none;
          width: 14px; height: 18px;
          background: var(--foreground);
          border: 1px solid var(--neon-magenta);
          box-shadow: 0 0 10px var(--neon-magenta);
          cursor: pointer;
        }
        .glitch-slider::-moz-range-thumb {
          width: 14px; height: 18px;
          background: var(--foreground);
          border: 1px solid var(--neon-magenta);
          box-shadow: 0 0 10px var(--neon-magenta);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
