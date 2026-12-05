import { useEffect, useRef } from "react";
import { createRenderer, type Renderer } from "@/lib/renderer";
import type { FilterParams } from "@/lib/filters";

export type ViewfinderHandle = {
  capture: () => HTMLImageElement | null;
};

export function Viewfinder({
  source,
  params,
  mirror,
  onReady,
  className,
}: {
  source: HTMLVideoElement | HTMLImageElement | null;
  params: FilterParams;
  mirror?: boolean;
  onReady?: (handle: ViewfinderHandle) => void;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rendererRef = useRef<Renderer | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    try {
      rendererRef.current = createRenderer(canvas);
    } catch (e) {
      console.error(e);
      return;
    }

    const handle: ViewfinderHandle = {
      capture: () => {
        const c = canvasRef.current;
        if (!c) return null;
        const url = c.toDataURL("image/png");
        const img = new Image();
        img.src = url;
        return img;
      },
    };
    onReady?.(handle);

    const loop = () => {
      rendererRef.current?.render();
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rendererRef.current?.dispose();
      rendererRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const r = rendererRef.current;
    if (!r || !source) return;
    const w =
      source instanceof HTMLVideoElement
        ? source.videoWidth || 1280
        : source.naturalWidth || source.width || 1280;
    const h =
      source instanceof HTMLVideoElement
        ? source.videoHeight || 720
        : source.naturalHeight || source.height || 720;
    r.resize(w, h);
    r.setSource(source, !!mirror);
  }, [source, mirror]);

  useEffect(() => {
    rendererRef.current?.setParams(params);
  }, [params]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{ display: "block", width: "100%", height: "100%", objectFit: "contain" }}
    />
  );
}
