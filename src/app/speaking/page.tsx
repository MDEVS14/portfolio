import type { Metadata } from "next";
import { HatchedSpacer } from "@/components/HatchedSpacer";
import { portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Speaking · Manvendra Singh",
  description:
    "Talks, live technical demos, and regional AWS community events led by Manvendra Singh.",
};

export default function SpeakingPage() {
  return (
    <>
      <HatchedSpacer height="h-8" />

      <div className="screen-line-after border-x border-edge px-4 py-3">
        <h1 className="font-pixel text-2xl font-semibold sm:text-3xl">
          Speaking &amp; Workshops
        </h1>
      </div>

      <div className="border-x border-edge p-4">
        <p className="font-mono text-sm text-muted-foreground">
          {portfolioData.speakingIntro}
        </p>
      </div>

      <div className="screen-line-after border-x border-edge p-4 pt-0">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolioData.speakingEvents.map((event) => (
            <div
              key={event.title}
              className="group/card flex h-full flex-col gap-2 rounded-xl border border-dashed border-edge bg-background/50 p-3 shadow-xs transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
            >
              <div className="overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.image}
                  alt={event.title}
                  className={`aspect-video w-full rounded-lg object-cover transition-transform ${event.imageClassName ?? "group-hover/card:scale-[1.02]"}`}
                />
              </div>

              <div className="flex items-start justify-between gap-2 px-1">
                <h3 className="text-base leading-snug font-semibold">
                  {event.title}
                </h3>
                <span className="shrink-0 font-mono text-xs text-muted-foreground">
                  {event.date}
                </span>
              </div>

              <p className="flex-1 px-1 text-sm text-muted-foreground">
                {event.description}
              </p>

              <div className="flex flex-wrap gap-1.5 px-1">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-edge bg-background px-1.5 py-0.5 text-xs text-muted-foreground shadow-xs transition-all hover:shadow-none dark:border-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <HatchedSpacer />
    </>
  );
}
