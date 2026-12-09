"use client";

import { useEffect, useRef } from "react";

interface AmbientStar {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  depth: number;
  isSparkle: boolean;
}

export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");
    let stars: AmbientStar[] = [];

    const createStars = (w: number, h: number) => {
      const count = Math.min(380, Math.max(160, Math.floor((w * h) / 3800)));
      stars = Array.from({ length: count }, (_, i) => {
        const roll = Math.random();
        const isForeground = roll > 0.85;
        const isMid = !isForeground && roll > 0.5;
        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size: isForeground ? 3 : isMid ? 2 : 1,
          baseAlpha: isForeground
            ? 0.34 + Math.random() * 0.32
            : isMid
              ? 0.18 + Math.random() * 0.2
              : 0.08 + Math.random() * 0.12,
          twinkleSpeed: 0.001 + Math.random() * 0.0022,
          phase: Math.random() * Math.PI * 2,
          depth: isForeground ? 0.9 : isMid ? 0.55 : 0.25,
          isSparkle: isForeground && i % 2 === 0,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars(width, height);
    };

    const observer = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    resize();
    window.addEventListener("resize", resize);

    let lastTime = performance.now();
    const snap = (v: number) => Math.round(v / 2) * 2;

    const render = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const starRgb = isDark ? "228, 228, 231" : "63, 63, 70";
      const scrollParallax = window.scrollY * 0.08;
      // Softly dim stars inside the central 768px reading column so content stays crisp
      const centerHalf = 384;
      const centerX = width * 0.5;

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x -= 0.004 * dt * star.depth;
          if (star.x < -4) star.x = width + 4;
        }

        const twinkle = prefersReducedMotion
          ? 0.7
          : 0.35 + 0.65 * Math.sin(now * star.twinkleSpeed + star.phase);

        const drawX = snap(star.x);
        const rawY =
          ((star.y - scrollParallax * star.depth) % height + height) % height;
        const drawY = snap(rawY);

        const distFromCenter = Math.abs(drawX - centerX);
        const contentDamp = distFromCenter < centerHalf ? 0.28 : 1;
        const alpha = star.baseAlpha * twinkle * contentDamp;

        ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;
        if (star.isSparkle && twinkle > 0.72 && distFromCenter >= centerHalf) {
          const px = 2;
          ctx.fillRect(drawX, drawY, px, px);
          ctx.fillRect(drawX - px, drawY, px, px);
          ctx.fillRect(drawX + px, drawY, px, px);
          ctx.fillRect(drawX, drawY - px, px, px);
          ctx.fillRect(drawX, drawY + px, px, px);
        } else {
          ctx.fillRect(drawX, drawY, star.size, star.size);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
