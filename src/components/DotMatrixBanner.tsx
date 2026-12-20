"use client";

import { type CSSProperties, useEffect, useState } from "react";
import {
  BANNER_GLOWS,
  BANNER_SLIDES,
  getBannerIndex,
  setBannerIndex,
  subscribeBannerIndex,
} from "@/lib/bannerTheme";

export function DotMatrixBanner() {
  const [index, setIndex] = useState(getBannerIndex);

  useEffect(() => {
    return subscribeBannerIndex(setIndex);
  }, []);

  const slide = BANNER_SLIDES[index];
  const [glow, accent] = BANNER_GLOWS[slide.theme];

  const handleNext = () => {
    setBannerIndex(index + 1);
  };

  return (
    <div
      className="banner-glow border-x border-edge motion-safe:transition-shadow motion-safe:duration-500"
      style={{
        "--banner-glow": glow,
        "--banner-accent": accent,
      } as CSSProperties}
    >
      <button
        type="button"
        onClick={handleNext}
        title="Click to switch banner & theme"
        className="group relative block w-full cursor-pointer overflow-hidden text-left focus:outline-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={slide.src}
          alt={slide.alt}
          className="block h-[140px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.015] [image-rendering:pixelated] sm:h-[190px]"
        />
        <span className="pointer-events-none absolute right-2.5 bottom-2 rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-zinc-200 opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
          {index + 1}/{BANNER_SLIDES.length} · {slide.theme}
        </span>
      </button>
    </div>
  );
}
