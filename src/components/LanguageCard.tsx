import { chooseLanguage, useLanguage, type LanguageChoice } from "@/lib/i18n";

/** The languages keep their own names, so that everyone can find theirs. */
export function LanguageCard() {
  const { choice, t } = useLanguage();
  const options: [LanguageChoice, string][] = [
    ["system", t("languageSystem")],
    ["pl", "Polski"],
    ["en", "English"],
  ];
  return (
    <section className="border bg-card p-4 text-card-foreground">
      <h2 id="language" className="font-semibold">
        {t("language")}
      </h2>
      <div className="mt-3 flex flex-wrap gap-2" role="radiogroup" aria-labelledby="language">
        {options.map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={choice === value}
            onClick={() => chooseLanguage(value)}
            className={`min-h-11 flex-1 border px-3 py-2 font-mono text-xs uppercase tracking-widest whitespace-nowrap transition-colors ${
              choice === value
                ? "border-primary bg-primary/10 text-glow-magenta"
                : "border-border/70 text-muted-foreground"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </section>
  );
}
