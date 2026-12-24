import { Capacitor } from "@capacitor/core";
import { translate } from "@/lib/i18n";

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Canvas is empty."));
    }, "image/png");
  });
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image."));
    reader.onload = () => {
      // strip the "data:image/png;base64," prefix
      const s = String(reader.result);
      resolve(s.slice(s.indexOf(",") + 1));
    };
    reader.readAsDataURL(blob);
  });
}

/**
 * Export the rendered canvas as a PNG.
 * - Web: triggers a normal browser download.
 * - Native (Android APK): writes the file, then opens the OS share sheet so the
 *   user can save it to Photos / Files or send it anywhere. The plain `<a download>`
 *   trick does nothing inside an Android WebView, which is why exports silently
 *   failed before.
 * Resolves only once the file has actually been written/handed off; throws otherwise.
 */
export async function downloadCanvas(canvas: HTMLCanvasElement, name: string): Promise<void> {
  const blob = await canvasToBlob(canvas);

  if (Capacitor.isNativePlatform()) {
    const [{ Filesystem, Directory }, { Share }] = await Promise.all([
      import("@capacitor/filesystem"),
      import("@capacitor/share"),
    ]);
    const base64 = await blobToBase64(blob);
    const { uri } = await Filesystem.writeFile({
      path: name,
      data: base64,
      directory: Directory.Cache,
    });
    try {
      await Share.share({
        title: name,
        url: uri,
        dialogTitle: translate("shareTitle"),
      });
    } catch {
      // User dismissed the share sheet — the file is still written; not an error.
    }
    return;
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function timestamp() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}
