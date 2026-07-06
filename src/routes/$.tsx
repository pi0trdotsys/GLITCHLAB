import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: "NO SIGNAL — GLITCHLAB" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: NoSignal,
});

function NoSignal() {
  return (
    <div className="grain-bg scanline-overlay relative flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <div className="font-display text-[22vw] font-extrabold leading-none tracking-tighter text-glow-magenta sm:text-[160px]">
        404
      </div>
      <div className="mt-4 font-mono text-xs uppercase tracking-[0.4em] text-glow-cyan">
        NO SIGNAL · CH-404 · SIGNAL LOST
      </div>
      <p className="mt-3 max-w-md font-mono text-xs uppercase tracking-widest text-muted-foreground">
        The channel you tuned to isn't broadcasting. Return to the deck to
        pick up a live feed.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center border px-5 py-2 font-mono text-xs uppercase tracking-[0.3em] transition hover:bg-primary hover:text-primary-foreground"
        style={{ borderColor: "var(--neon-magenta)", color: "var(--neon-magenta)" }}
      >
        ◄ RETUNE TO CH-00
      </Link>
    </div>
  );
}