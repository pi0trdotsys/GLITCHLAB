import { useLanguage } from "@/lib/i18n";

export function ShutterButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  const { t } = useLanguage();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={t("captureFrame")}
      className="group relative h-20 w-20 rounded-full border-2 border-foreground/60 transition disabled:opacity-40 sm:h-24 sm:w-24"
    >
      <span
        className="absolute inset-2 rounded-full transition group-hover:scale-95 group-active:scale-90"
        style={{
          background: "radial-gradient(circle at 30% 30%, var(--neon-magenta), oklch(0.4 0.2 340))",
          boxShadow:
            "0 0 0 2px var(--background), 0 0 24px -2px var(--neon-magenta), inset 0 0 12px rgba(0,0,0,0.4)",
        }}
      />
      <span className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {t("capture")}
      </span>
    </button>
  );
}
