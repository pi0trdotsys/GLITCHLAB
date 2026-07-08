import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "dev.glitchlab.app",
  appName: "GLITCHLAB",
  // Static SPA produced by `bun run build:mobile` (CAPACITOR_BUILD=1, nitro disabled).
  webDir: "dist/client",
  android: {
    // Allow the WebView to grant getUserMedia (camera) prompts to the page.
    allowMixedContent: true,
  },
};

export default config;
