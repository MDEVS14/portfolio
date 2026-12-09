"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
  depth: number;
  isSparkle: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
}

export function DotMatrixBanner() {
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
    let stars: Star[] = [];
    const shootingStars: ShootingStar[] = [];
    const burstParticles: BurstParticle[] = [];
    let nextShootTime = performance.now() + 2600;

    const pointer = { nx: 0, ny: 0, targetNx: 0, targetNy: 0 };

    const createStars = (w: number, h: number) => {
      const count = Math.max(130, Math.floor((w * h) / 480));
      stars = Array.from({ length: count }, (_, i) => {
        const layerRoll = Math.random();
        const isForeground = layerRoll > 0.87;
        const isMid = !isForeground && layerRoll > 0.55;

        const depth = isForeground
          ? 0.9 + Math.random() * 0.45
          : isMid
            ? 0.45 + Math.random() * 0.35
            : 0.15 + Math.random() * 0.22;

        const size = isForeground ? 3 : isMid ? 2 : 1;

        const baseAlpha = isForeground
          ? 0.55 + Math.random() * 0.4
          : isMid
            ? 0.3 + Math.random() * 0.3
            : 0.14 + Math.random() * 0.2;

        return {
          x: Math.random() * w,
          y: Math.random() * h,
          size,
          baseAlpha,
          twinkleSpeed: 0.001 + Math.random() * 0.0024,
          phase: Math.random() * Math.PI * 2,
          depth,
          isSparkle: isForeground && i % 3 === 0,
        };
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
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

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetNx = ((e.clientX - rect.left) / Math.max(1, width) - 0.5) * 2;
      pointer.targetNy = ((e.clientY - rect.top) / Math.max(1, height) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Launch a pixel shooting star from the clicked coordinate
      const dir = clickX > width * 0.5 ? -1 : 1;
      shootingStars.push({
        x: clickX,
        y: clickY,
        vx: dir * (0.32 + Math.random() * 0.14),
        vy: 0.1 + Math.random() * 0.08,
        length: 42 + Math.random() * 20,
        life: 0,
        maxLife: 620,
      });

      // Spawn crisp 8-bit pixel starburst particles
      const sparkCount = 14;
      for (let i = 0; i < sparkCount; i++) {
        const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() - 0.5) * 0.3;
        const speed = 0.04 + Math.random() * 0.11;
        burstParticles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: i % 3 === 0 ? 3 : 2,
          life: 0,
          maxLife: 480 + Math.random() * 260,
        });
      }
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown);

    let lastTime = performance.now();
    const snap = (v: number) => Math.round(v / 2) * 2;

    const render = (now: number) => {
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      pointer.nx += (pointer.targetNx - pointer.nx) * 0.06;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.06;

      const starRgb = isDark ? "244, 244, 245" : "39, 39, 42";

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.x -= 0.008 * dt * star.depth;
          if (star.x < -4) star.x = width + 4;
        }

        const twinkle = prefersReducedMotion
          ? 0.7
          : 0.45 + 0.55 * Math.sin(now * star.twinkleSpeed + star.phase);
        const alpha = star.baseAlpha * twinkle;

        const drawX = snap(star.x + pointer.nx * 16 * star.depth);
        const drawY = snap(star.y + pointer.ny * 10 * star.depth);

        ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;

        if (star.isSparkle && twinkle > 0.72) {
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
        // Ambient shooting star
        if (now >= nextShootTime && width > 0) {
          shootingStars.push({
            x: width * (0.25 + Math.random() * 0.6),
            y: height * (0.08 + Math.random() * 0.35),
            vx: -0.28 - Math.random() * 0.14,
            vy: 0.12 + Math.random() * 0.08,
            length: 36 + Math.random() * 24,
            life: 0,
            maxLife: 650,
          });
          nextShootTime = now + 4500 + Math.random() * 4500;
        }

        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const sStar = shootingStars[i];
          sStar.x += sStar.vx * dt;
          sStar.y += sStar.vy * dt;
          sStar.life += dt;

          const progress = sStar.life / sStar.maxLife;
          if (progress >= 1) {
            shootingStars.splice(i, 1);
            continue;
          }

          const fade = Math.sin(progress * Math.PI);
          const norm = Math.hypot(sStar.vx, sStar.vy);
          const steps = 10;
          for (let s = 0; s < steps; s++) {
            const dist = (s / steps) * sStar.length;
            const px = snap(sStar.x - (sStar.vx / norm) * dist);
            const py = snap(sStar.y - (sStar.vy / norm) * dist);
            const stepAlpha = (1 - s / steps) * 0.9 * fade;
            const blockSize = s < 3 ? 3 : 2;
            ctx.fillStyle = `rgba(${starRgb}, ${stepAlpha})`;
            ctx.fillRect(px, py, blockSize, blockSize);
          }
        }

        // Click starburst pixel particles
        for (let i = burstParticles.length - 1; i >= 0; i--) {
          const p = burstParticles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.985;
          p.vy *= 0.985;
          p.life += dt;

          const progress = p.life / p.maxLife;
          if (progress >= 1) {
            burstParticles.splice(i, 1);
            continue;
          }

          const alpha = (1 - progress) * 0.95;
          ctx.fillStyle = `rgba(${starRgb}, ${alpha})`;
          ctx.fillRect(snap(p.x), snap(p.y), p.size, p.size);
        }

        rafId = window.requestAnimationFrame(render);
      }
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  return (
    <div className="border-x border-edge">
      <div className="overflow-hidden p-4 sm:p-5">
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          title="Click anywhere for a pixel starburst"
          className="block h-[84px] w-full cursor-pointer [mask-image:linear-gradient(to_bottom,transparent_0%,black_12%,black_88%,transparent_100%)] sm:h-[116px]"
        />
      </div>
    </div>
  );
}
