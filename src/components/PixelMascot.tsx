"use client";

import { useEffect, useRef, useState } from "react";

type CatMood = "idle" | "blink" | "heart" | "cloud";

const QUIPS = [
  "mew! catch a petal 🌸",
  "*purrs in python*",
  "fueled by coffee ☕",
  "2,300+ builders strong",
  "shipping agents & rag!",
  "empathy > ego ♡",
];

export function PixelMascot() {
  const posRef = useRef({ x: 40, y: 180 });
  const targetRef = useRef({ x: 40, y: 180 });
  const [renderPos, setRenderPos] = useState({ x: 40, y: 180 });
  const [facing, setFacing] = useState<"left" | "right">("right");
  const [walking, setWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState(0);
  const [mood, setMood] = useState<CatMood>("idle");
  const [quipIndex, setQuipIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [hopping, setHopping] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Pick roaming waypoints mostly along the outer rails/edges so content stays clear
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const pickTarget = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const centerHalf = 384;
      const onWideScreen = vw > centerHalf * 2 + 140;

      let nextX: number;
      if (onWideScreen) {
        const margin = (vw - centerHalf * 2) / 2;
        const goLeft = Math.random() > 0.5;
        nextX = goLeft
          ? 24 + Math.random() * Math.max(20, margin - 72)
          : vw - margin + 16 + Math.random() * Math.max(20, margin - 72);
      } else {
        nextX = 20 + Math.random() * Math.max(40, vw - 80);
      }

      const nextY = 90 + Math.random() * Math.max(120, vh - 170);
      targetRef.current = { x: nextX, y: nextY };
      setFacing(nextX >= posRef.current.x ? "right" : "left");
    };

    // Initial position on left or right margin
    const initX =
      window.innerWidth > 900 ? Math.max(28, (window.innerWidth - 768) / 2 - 64) : 24;
    const initY = Math.max(140, window.innerHeight - 160);
    posRef.current = { x: initX, y: initY };
    targetRef.current = { x: initX, y: initY };
    const initRaf = window.requestAnimationFrame(() =>
      setRenderPos({ x: initX, y: initY })
    );

    if (prefersReduced) {
      return () => window.cancelAnimationFrame(initRaf);
    }

    const roamInterval = window.setInterval(pickTarget, 5200);
    const firstMove = window.setTimeout(pickTarget, 1400);

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.clearInterval(roamInterval);
      window.clearTimeout(firstMove);
    };
  }, []);

  // Smooth movement loop toward current waypoint
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const tick = () => {
      const curr = posRef.current;
      const tgt = targetRef.current;
      const dx = tgt.x - curr.x;
      const dy = tgt.y - curr.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 1.5) {
        const speed = Math.min(1.6, dist * 0.025);
        curr.x += (dx / dist) * speed;
        curr.y += (dy / dist) * speed;
        setRenderPos({ x: Math.round(curr.x), y: Math.round(curr.y) });
        setWalking(true);
      } else {
        setWalking(false);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Walk leg + tail animation frame
  useEffect(() => {
    const interval = window.setInterval(() => {
      setWalkFrame((prev) => (prev + 1) % 2);
    }, walking ? 180 : 600);
    return () => window.clearInterval(interval);
  }, [walking]);

  // Natural blinking
  useEffect(() => {
    let timeoutId = 0;
    const scheduleBlink = () => {
      timeoutId = window.setTimeout(() => {
        setMood((prev) => (prev === "idle" ? "blink" : prev));
        window.setTimeout(() => {
          setMood((prev) => (prev === "blink" ? "idle" : prev));
          scheduleBlink();
        }, 140);
      }, 2800 + Math.random() * 3000);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  const handleClick = () => {
    setHopping(true);
    setMood(Math.random() > 0.5 ? "heart" : "cloud");
    setQuipIndex((prev) => (prev + 1) % QUIPS.length);
    setShowBubble(true);

    // Trot to a new spot after being petted
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const centerHalf = 384;
    let nextX = 24 + Math.random() * Math.max(40, vw - 80);
    if (vw > centerHalf * 2 + 140) {
      const margin = (vw - centerHalf * 2) / 2;
      nextX =
        Math.random() > 0.5
          ? 24 + Math.random() * Math.max(20, margin - 72)
          : vw - margin + 16 + Math.random() * Math.max(20, margin - 72);
    }
    const nextY = 90 + Math.random() * Math.max(120, vh - 170);
    targetRef.current = { x: nextX, y: nextY };
    setFacing(nextX >= posRef.current.x ? "right" : "left");

    window.setTimeout(() => setHopping(false), 360);
    window.setTimeout(() => setMood("idle"), 1400);
    window.setTimeout(() => setShowBubble(false), 3200);
  };

  if (dismissed) return null;

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 z-40 select-none"
      style={{
        transform: `translate3d(${renderPos.x}px, ${renderPos.y}px, 0)`,
      }}
    >
      <div className="relative flex flex-col items-center">
        {/* Speech bubble */}
        <div
          className={`mb-1.5 whitespace-nowrap rounded-lg border border-dashed border-edge bg-background/95 px-2 py-0.5 font-mono text-[11px] text-foreground shadow-sm backdrop-blur-xs transition-all duration-200 ${showBubble
            ? "translate-y-0 opacity-100"
            : "translate-y-1 opacity-0"
            }`}
        >
          {QUIPS[quipIndex]}
        </div>

        {/* Floating pixel cat sprite (no container box) */}
        <div className="group pointer-events-auto relative">
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Hide pixel cat"
            title="Hide companion"
            className="absolute -top-2 -right-2 z-10 hidden size-4 cursor-pointer items-center justify-center rounded-full border border-edge bg-background font-mono text-[10px] leading-none text-muted-foreground group-hover:flex hover:text-foreground"
          >
            ×
          </button>

          <button
            type="button"
            onClick={handleClick}
            onMouseEnter={() => setShowBubble(true)}
            onMouseLeave={() => setShowBubble(false)}
            aria-label="Interactive roaming pixel cat"
            title="Click to pet!"
            className={`cursor-pointer p-1 transition-transform duration-200 ${hopping ? "-translate-y-3 scale-110" : "translate-y-0"
              }`}
          >
            <svg
              width="36"
              height="36"
              viewBox="0 0 16 16"
              fill="none"
              shapeRendering="crispEdges"
              className="text-foreground drop-shadow-xs"
              style={{
                transform: facing === "left" ? "scaleX(-1)" : "scaleX(1)",
              }}
            >
              {/* Floating heart / cloud above head when clicked */}
              {mood === "heart" && (
                <>
                  <rect x="7" y="0" width="1" height="1" fill="#f43f5e" />
                  <rect x="9" y="0" width="1" height="1" fill="#f43f5e" />
                  <rect x="6" y="1" width="5" height="1" fill="#f43f5e" />
                  <rect x="7" y="2" width="3" height="1" fill="#f43f5e" />
                  <rect x="8" y="3" width="1" height="1" fill="#f43f5e" />
                </>
              )}
              {mood === "cloud" && (
                <>
                  <rect x="7" y="0" width="2" height="1" fill="#00a5ef" />
                  <rect x="6" y="1" width="4" height="1" fill="#00a5ef" />
                  <rect x="5" y="2" width="6" height="1" fill="#00a5ef" />
                </>
              )}

              {/* Pointy cat ears */}
              <rect x="5" y="3" width="1" height="2" fill="currentColor" />
              <rect x="6" y="4" width="1" height="1" fill="currentColor" />
              <rect x="10" y="3" width="1" height="2" fill="currentColor" />
              <rect x="9" y="4" width="1" height="1" fill="currentColor" />

              {/* Head */}
              <rect x="5" y="5" width="6" height="4" fill="currentColor" />
              <rect x="4" y="6" width="1" height="2" fill="currentColor" />
              <rect x="11" y="6" width="1" height="2" fill="currentColor" />

              {/* Eyes (knocked out in background color) */}
              {mood === "blink" ? (
                <>
                  <rect x="6" y="7" width="1" height="1" className="fill-background" />
                  <rect x="9" y="7" width="1" height="1" className="fill-background" />
                </>
              ) : (
                <>
                  <rect x="6" y="6" width="1" height="2" className="fill-background" />
                  <rect x="9" y="6" width="1" height="2" className="fill-background" />
                </>
              )}

              {/* Body */}
              <rect x="4" y="9" width="6" height="3" fill="currentColor" />
              <rect x="3" y="10" width="1" height="2" fill="currentColor" />

              {/* Swishing pixel tail */}
              {walkFrame === 0 ? (
                <>
                  <rect x="2" y="9" width="1" height="1" fill="currentColor" />
                  <rect x="1" y="8" width="1" height="1" fill="currentColor" />
                </>
              ) : (
                <>
                  <rect x="2" y="10" width="1" height="1" fill="currentColor" />
                  <rect x="1" y="9" width="1" height="1" fill="currentColor" />
                </>
              )}

              {/* Animated pixel legs */}
              {walking && walkFrame === 1 ? (
                <>
                  <rect x="3" y="12" width="1" height="2" fill="currentColor" />
                  <rect x="6" y="12" width="1" height="1" fill="currentColor" />
                  <rect x="8" y="12" width="1" height="2" fill="currentColor" />
                  <rect x="10" y="12" width="1" height="1" fill="currentColor" />
                </>
              ) : (
                <>
                  <rect x="4" y="12" width="1" height="2" fill="currentColor" />
                  <rect x="6" y="12" width="1" height="2" fill="currentColor" />
                  <rect x="8" y="12" width="1" height="1" fill="currentColor" />
                  <rect x="9" y="12" width="1" height="2" fill="currentColor" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
