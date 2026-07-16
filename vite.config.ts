// @lovable.dev/vite-tanstack-config already includes the following - do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// When set, produce a fully static client bundle (SPA) with no nitro/Cloudflare
// server, so the app can be packaged into a native Android APK via Capacitor.
// The normal `bun run build` (used by Lovable's Cloudflare deploy) is unaffected.
const isMobileBuild = process.env.CAPACITOR_BUILD === "1";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Mobile build only: prerender a static shell so the app runs fully client-side.
    ...(isMobileBuild ? { spa: { enabled: true } } : {}),
  },
  // Mobile build only: disable nitro so the output is a plain static SPA (dist/) that
  // Capacitor can copy into the Android WebView and load from file://.
  ...(isMobileBuild ? { nitro: false as const } : {}),
});
