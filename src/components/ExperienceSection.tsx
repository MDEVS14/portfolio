"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(() =>
    portfolioData.experiences.map(() => false)
  );

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.getAttribute("data-index"));
          if (!Number.isNaN(idx) && entry.isIntersecting) {
            setVisibleItems((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.6;
      const total = rect.height;
      const passed = viewportTrigger - rect.top;
      const ratio = total > 0 ? Math.min(1, Math.max(0, passed / total)) : 0;

      setScrollProgress(ratio);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateProgress();
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const totalCount = portfolioData.experiences.length;

  return (
    <section>
      <SectionHeader title="Experience" />
      <div className="screen-line-after border-x border-edge p-4">
        <div ref={containerRef} className="relative w-full space-y-8 font-sans">
          {/* Static background timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[8px] w-px bg-zinc-200 md:left-[32px] dark:bg-zinc-800"
          />

          {/* Scroll-driven animated progress line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[8px] w-px origin-top bg-gradient-to-b from-sky-500 via-emerald-500 to-sky-500 transition-transform duration-75 ease-out md:left-[32px]"
            style={{ transform: `scaleY(${scrollProgress})` }}
          />

          {portfolioData.experiences.map((exp, idx) => {
            const threshold = totalCount > 1 ? idx / totalCount : 0;
            const nodeActive = scrollProgress >= threshold + 0.05;
            const isVisible = visibleItems[idx];

            return (
              <div
                key={`${exp.company}-${exp.role}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-index={idx}
                className={`relative flex flex-col gap-3 transition-all duration-500 ease-out md:flex-row md:gap-8 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <div className="flex items-center gap-3 md:w-[35%] md:shrink-0 md:items-start">
                  <span
                    className={`relative z-10 mt-1 ml-[1px] flex size-[15px] shrink-0 items-center justify-center rounded-full border bg-background transition-all duration-300 md:ml-[25px] ${
                      nodeActive
                        ? "scale-110 border-sky-500 shadow-[0_0_10px_rgba(0,165,239,0.45)]"
                        : "border-zinc-300 dark:border-zinc-600"
                    }`}
                  >
                    <span
                      className={`size-1.5 rounded-full transition-colors duration-300 ${
                        nodeActive
                          ? "bg-sky-500"
                          : "bg-zinc-400 dark:bg-zinc-500"
                      }`}
                    />
                  </span>
                  <h3 className="text-lg font-medium text-foreground md:pl-3 md:text-xl">
                    {exp.company}
                  </h3>
                </div>

                <div className="flex-1 space-y-2 pl-7 md:pl-0">
                  <h4 className="font-medium text-foreground">{exp.role}</h4>
                  <p className="font-mono text-xs text-muted-foreground">
                    {exp.period}
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-xs leading-relaxed text-muted-foreground">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-lg border border-edge bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-muted-foreground dark:border-zinc-700 dark:bg-zinc-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
