"use client";

import { useEffect, useRef } from "react";
import {
  BANNER_GLOWS,
  BANNER_SLIDES,
  getBannerIndex,
  subscribeBannerIndex,
  type BannerThemeId,
} from "@/lib/bannerTheme";

interface ThemeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  swayAmp: number;
  swaySpeed: number;
  phase: number;
  alpha: number;
  colorIdx: number;
}

const THEME_PALETTES_DARK: Record<BannerThemeId, string[]> = {
  sakura: ["251, 207, 232", "249, 168, 212", "244, 114, 182", "255, 241, 246"],
  moonlight: ["190, 242, 238", "155, 217, 244", "196, 205, 255", "230, 249, 255"],
  snow: ["244, 244, 245", "226, 232, 240", "216, 180, 254", "196, 181, 253"],
  autumn: ["239, 68, 68", "249, 115, 22", "251, 146, 60", "250, 204, 21"],
  "lantern-embers": ["251, 146, 60", "253, 186, 116", "253, 224, 71", "248, 113, 113"],
};

const THEME_PALETTES_LIGHT: Record<BannerThemeId, string[]> = {
  sakura: ["244, 63, 94", "236, 72, 153", "251, 113, 133", "190, 24, 93"],
  moonlight: ["26, 113, 124", "38, 102, 148", "81, 87, 152", "51, 126, 143"],
  snow: ["100, 116, 139", "139, 92, 246", "71, 85, 105", "109, 40, 217"],
  autumn: ["220, 38, 38", "234, 88, 12", "217, 119, 6", "185, 28, 28"],
  "lantern-embers": ["234, 88, 12", "217, 119, 6", "202, 138, 4", "220, 38, 38"],
};

function particleCount(theme: BannerThemeId, w: number, h: number) {
  const area = w * h;
  if (theme === "lantern-embers") {
    return Math.min(22, Math.max(10, Math.floor(area / 80000)));
  }
  if (theme === "moonlight") {
    return Math.min(32, Math.max(14, Math.floor(area / 50000)));
  }
  return Math.min(58, Math.max(26, Math.floor(area / 28000)));
}

function createParticle(
  w: number,
  h: number,
  theme: BannerThemeId,
  randomY: boolean
): ThemeParticle {
  const depth = 0.45 + Math.random() * 0.55;

  if (theme === "sakura") {
    return {
      x: Math.random() * (w + 80) - 40,
      y: randomY ? Math.random() * h : -16 - Math.random() * 48,
      vx: 8 + Math.random() * 14 * depth,
      vy: 14 + Math.random() * 16 * depth,
      size: Math.random() > 0.55 ? 2 : 1,
      swayAmp: 14 + Math.random() * 16,
      swaySpeed: 0.0007 + Math.random() * 0.0009,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + depth * 0.4,
      colorIdx: Math.floor(Math.random() * 4),
    };
  }

  if (theme === "moonlight") {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      vx: 0,
      vy: 0,
      size: depth > 0.84 ? 2 : 1,
      swayAmp: 0,
      swaySpeed: 0.0007 + Math.random() * 0.0009,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.28 + depth * 0.35,
      colorIdx: Math.floor(Math.random() * 4),
    };
  }

  if (theme === "snow") {
    return {
      x: Math.random() * (w + 40) - 20,
      y: randomY ? Math.random() * h : -12 - Math.random() * 36,
      vx: (Math.random() - 0.35) * 8,
      vy: 16 + Math.random() * 22 * depth,
      size: Math.random() > 0.7 ? 4 : Math.random() > 0.4 ? 3 : 2,
      swayAmp: 8 + Math.random() * 12,
      swaySpeed: 0.0006 + Math.random() * 0.0008,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + depth * 0.45,
      colorIdx: Math.floor(Math.random() * 4),
    };
  }

  if (theme === "autumn") {
    return {
      x: Math.random() * (w + 100) - 50,
      y: randomY ? Math.random() * h : -18 - Math.random() * 40,
      vx: 18 + Math.random() * 22 * depth,
      vy: 12 + Math.random() * 14 * depth,
      size: Math.random() > 0.5 ? 2 : 1,
      swayAmp: 16 + Math.random() * 20,
      swaySpeed: 0.0009 + Math.random() * 0.0011,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.4 + depth * 0.4,
      colorIdx: Math.floor(Math.random() * 4),
    };
  }

  return {
    x: Math.random() * w,
    y: randomY ? Math.random() * h : h + 8 + Math.random() * 40,
    vx: (Math.random() - 0.5) * 6,
    vy: -6 - Math.random() * 10 * depth,
    size: Math.random() > 0.4 ? 2 : 1,
    swayAmp: 6 + Math.random() * 8,
    swaySpeed: 0.001 + Math.random() * 0.001,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.4 + depth * 0.4,
    colorIdx: Math.floor(Math.random() * 4),
  };
}

function paint(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number
) {
  ctx.fillRect(x, y, w, h);
}

function drawSakura(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rgb: string,
  alpha: number
) {
  const s = scale;
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  paint(ctx, x + 2 * s, y, 3 * s, 2 * s);
  paint(ctx, x, y + 2 * s, 2 * s, 3 * s);
  paint(ctx, x + 5 * s, y + 2 * s, 2 * s, 3 * s);
  paint(ctx, x + 2 * s, y + 5 * s, 3 * s, 2 * s);
  ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.85})`;
  paint(ctx, x + 2 * s, y + 2 * s, 3 * s, 3 * s);
}

function drawMaple(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rgb: string,
  alpha: number
) {
  const s = scale;
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  paint(ctx, x + 3 * s, y, 3 * s, 2 * s);
  paint(ctx, x, y + 2 * s, 3 * s, 2 * s);
  paint(ctx, x + 6 * s, y + 2 * s, 3 * s, 2 * s);
  paint(ctx, x + 2 * s, y + 3 * s, 5 * s, 3 * s);
  paint(ctx, x + 1 * s, y + 5 * s, 2 * s, 2 * s);
  paint(ctx, x + 6 * s, y + 5 * s, 2 * s, 2 * s);
  ctx.fillStyle = `rgba(120, 53, 15, ${alpha})`;
  paint(ctx, x + 4 * s, y + 6 * s, s, 2 * s);
}

function drawLantern(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  rgb: string,
  alpha: number,
  glow: number
) {
  const s = scale;
  ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.55})`;
  paint(ctx, x + 3 * s, y, 2 * s, s);
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  paint(ctx, x + s, y + s, 6 * s, 6 * s);
  ctx.fillStyle = `rgba(254, 243, 199, ${alpha * glow})`;
  paint(ctx, x + 2 * s, y + 2 * s, 2 * s, 4 * s);
  ctx.fillStyle = `rgba(${rgb}, ${alpha * 0.7})`;
  paint(ctx, x + 3 * s, y + 7 * s, 2 * s, s);
}

function drawBreeze(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  now: number,
  rgb: string
) {
  const margin = Math.max(width * 0.14, (width - 768) / 2);
  const length = Math.min(156, margin * 0.72);
  ctx.save();
  const pixel = width < 768 ? 2 : 3;
  const columns = Math.round(length / pixel);
  ctx.fillStyle = `rgb(${rgb})`;
  for (let side = 0; side < 2; side++) {
    const cycle = now / 9200 + side * 0.5;
    const t = (cycle % 1) / 0.62;
    if (t >= 1) continue;

    const x = side * (width - margin) - length + t * (margin + length);
    const y = height * (0.56 + 0.29 * Math.sin(Math.floor(cycle) * 2.4 + side * 3));
    const start = Math.round(x / pixel);
    const base = Math.round(y / pixel);
    const opacity = 0.24 * Math.sin(t * Math.PI);

    for (let col = 0; col < columns; col++) {
      const u = col / (columns - 1);
      const wave = Math.sin(2 * Math.PI * (u + t * 0.35));
      const row = base + Math.round(2 * wave - 2 * u);
      const px = (start + col) * pixel;
      ctx.globalAlpha = opacity * Math.sin(Math.PI * u);
      ctx.fillRect(px, row * pixel, pixel, pixel);

      if (u > 0.18 && u < 0.86) {
        ctx.globalAlpha *= 0.55;
        ctx.fillRect(px, (row + 3) * pixel, pixel, pixel);
      }
    }
  }
  ctx.restore();
}

export function CloudMeshBackground() {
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
    let activeTheme: BannerThemeId = BANNER_SLIDES[getBannerIndex()].theme;
    let particles: ThemeParticle[] = [];

    const populate = (w: number, h: number) => {
      const [glow, accent] = BANNER_GLOWS[activeTheme];
      canvas.style.background = `
        radial-gradient(ellipse at 50% 0%, rgba(${glow}, 0.13), transparent 65%),
        radial-gradient(ellipse at 90% 60%, rgba(${accent}, 0.07), transparent 55%)
      `;
      const count = particleCount(activeTheme, w, h);
      particles = Array.from({ length: count }, () =>
        createParticle(w, h, activeTheme, true)
      );
    };

    const unsubBanner = subscribeBannerIndex((idx) => {
      activeTheme = BANNER_SLIDES[idx].theme;
      populate(width, height);
      if (prefersReducedMotion) rafId = window.requestAnimationFrame(render);
    });

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      populate(width, height);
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

    const render = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      const dtSec = dt * 0.001;
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      const palette = isDark
        ? THEME_PALETTES_DARK[activeTheme]
        : THEME_PALETTES_LIGHT[activeTheme];
      const centerHalf = 384;
      const centerX = width * 0.5;

      if (activeTheme === "moonlight" && !prefersReducedMotion) {
        drawBreeze(ctx, width, height, now, palette[1]);
      }

      if (activeTheme === "autumn" && !prefersReducedMotion) {
        const cycle = now / 4600;
        const x = width * (Math.floor(cycle) % 2 ? 0.88 : 0.12);
        const y = height * (0.86 + 0.06 * Math.sin(Math.floor(cycle)));
        ctx.save();
        ctx.lineWidth = 0.85;
        for (const delay of [0, 0.13]) {
          const t = (cycle % 1 - delay) / 0.72;
          if (t <= 0 || t >= 1) continue;
          const radius = 4 + 44 * t;
          ctx.strokeStyle = `rgba(${palette[2]}, ${0.16 * Math.sin(Math.PI * t)})`;
          ctx.beginPath();
          ctx.ellipse(x, y, radius, radius * 0.29, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!prefersReducedMotion && activeTheme !== "moonlight") {
          const sway = Math.sin(now * p.swaySpeed + p.phase) * p.swayAmp;
          p.x += (p.vx + sway) * dtSec;
          p.y += p.vy * dtSec;

          if (activeTheme === "lantern-embers") {
            if (p.y < -20 || p.x > width + 30 || p.x < -30) {
              particles[i] = createParticle(width, height, activeTheme, false);
            }
          } else if (p.y > height + 24 || p.x > width + 40 || p.x < -40) {
            particles[i] = createParticle(width, height, activeTheme, false);
          }
        }

        const distFromCenter = Math.abs(p.x - centerX);
        const damp = distFromCenter < centerHalf ? 0.32 : 1;
        const pulse =
          activeTheme === "lantern-embers"
            ? 0.55 + 0.45 * Math.sin(now * 0.004 + p.phase)
            : activeTheme === "moonlight"
              ? 0.62 + 0.38 * Math.sin(now * p.swaySpeed + p.phase)
              : 1;
        const alpha = p.alpha * damp * pulse;
        const rgb = palette[p.colorIdx % palette.length];
        const pxX = Math.round(p.x);
        const pxY = Math.round(p.y);

        if (activeTheme === "sakura") {
          drawSakura(ctx, pxX, pxY, p.size, rgb, alpha);
        } else if (activeTheme === "moonlight") {
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fillRect(pxX, pxY, 1, 1);
          if (p.size === 2) {
            ctx.fillStyle = `rgba(${rgb}, ${alpha * pulse * 0.6})`;
            ctx.fillRect(pxX - 2, pxY, 5, 1);
            ctx.fillRect(pxX, pxY - 2, 1, 5);
          }
        } else if (activeTheme === "snow") {
          ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
          ctx.fillRect(pxX, pxY, p.size, p.size);
        } else if (activeTheme === "autumn") {
          drawMaple(ctx, pxX, pxY, p.size, rgb, alpha);
        } else {
          drawLantern(ctx, pxX, pxY, p.size, rgb, alpha, pulse);
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      unsubBanner();
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-60 dark:opacity-100"
    />
  );
}
