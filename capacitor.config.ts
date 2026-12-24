import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "dev.glitchlab.app",
  appName: "GLITCHLAB",
  // Static SPA produced by `bun run build:mobile` (CAPACITOR_BUILD=1, nitro disabled).
  webDir: "dist/client",
  // The colour of the splash screen, so the page is not white before it draws itself.
  backgroundColor: "#07030D",
  plugins: {
    // The app is always dark, so the clock and icons stay white also when the phone is in light mode.
    SystemBars: { style: "DARK" },
  },
  android: {
    // Allow the WebView to grant getUserMedia (camera) prompts to the page.
    allowMixedContent: true,
  },
};

export default config;
