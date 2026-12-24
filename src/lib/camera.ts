import type { TextKey } from "@/lib/i18n";

export type CameraHandle = {
  video: HTMLVideoElement;
  stop: () => void;
  facing: "user" | "environment";
};

/** Why the camera did not start, as a text for the user. The browser's own messages are only in English. */
export function cameraProblem(error: unknown): TextKey {
  if (typeof navigator === "undefined" || !navigator.mediaDevices) return "cameraUnavailable";
  const name = error instanceof Error ? error.name : "";
  if (name === "NotAllowedError") return "cameraDenied";
  return name === "NotFoundError" ? "cameraMissing" : "cameraFailed";
}

export async function startCamera(
  facing: "user" | "environment" = "environment",
): Promise<CameraHandle> {
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("Camera API unavailable in this browser.");
  }
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false,
  });
  const video = document.createElement("video");
  video.playsInline = true;
  video.muted = true;
  video.autoplay = true;
  video.srcObject = stream;
  await new Promise<void>((resolve) => {
    if (video.readyState >= 2) return resolve();
    video.onloadedmetadata = () => resolve();
  });
  await video.play().catch(() => {});
  return {
    video,
    facing,
    stop: () => {
      stream.getTracks().forEach((t) => t.stop());
      video.srcObject = null;
    },
  };
}

export function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Could not load image."));
    };
    img.src = url;
  });
}
