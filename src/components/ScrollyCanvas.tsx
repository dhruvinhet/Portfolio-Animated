"use client";

import { useEffect, useRef } from "react";
import type { MotionValue } from "framer-motion";
import { frameCount, getFrame, subscribeFrames } from "@/lib/scroll-frames";

export default function ScrollyCanvas({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf: number | undefined;
    let lastKey = "";

    function render() {
      raf = undefined;
      if (!canvas || !ctx) return;
      const position = Math.min(1, Math.max(0, scrollYProgress.get())) * (frameCount - 1);
      const lo = Math.floor(position);
      const hi = Math.min(lo + 1, frameCount - 1);
      let index = lo;
      let first = getFrame(lo);
      for (let gap = 1; !first && gap < frameCount; gap++) {
        if (getFrame(lo + gap)) index = lo + gap;
        else if (getFrame(lo - gap)) index = lo - gap;
        else continue;
        first = getFrame(index);
      }
      if (!first) return;
      const second = index === lo && lo !== hi && !reducedMotion.matches ? getFrame(hi) : undefined;
      const mix = second ? Math.round((position - lo) * 48) / 48 : 0;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      const key = `${index}:${mix}:${width}:${height}`;
      if (key === lastKey) return;
      lastKey = key;
      if (canvas.width !== width) canvas.width = width;
      if (canvas.height !== height) canvas.height = height;
      const scale = Math.max(width / first.naturalWidth, height / first.naturalHeight);
      const w = first.naturalWidth * scale;
      const h = first.naturalHeight * scale;
      const x = (width - w) / 2;
      const y = (height - h) / 2;
      ctx.globalAlpha = 1;
      ctx.drawImage(first, x, y, w, h);
      if (second && mix > 0) {
        ctx.globalAlpha = mix;
        ctx.drawImage(second, x, y, w, h);
        ctx.globalAlpha = 1;
      }
    }

    const invalidate = () => {
      if (raf === undefined) raf = requestAnimationFrame(render);
    };
    const stopFrames = subscribeFrames(invalidate);
    const stopScroll = scrollYProgress.on("change", invalidate);
    const resize = new ResizeObserver(invalidate);
    resize.observe(canvas);
    reducedMotion.addEventListener("change", invalidate);
    return () => {
      stopFrames();
      stopScroll();
      resize.disconnect();
      reducedMotion.removeEventListener("change", invalidate);
      if (raf !== undefined) cancelAnimationFrame(raf);
    };
  }, [scrollYProgress]);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 z-0 h-full w-full object-cover bg-[#0a0a0a]" />;
}
