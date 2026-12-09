import { portfolioData } from "@/data/portfolio";
import { DotMatrixBanner } from "./DotMatrixBanner";
import { VerifiedBadge } from "./icons";

export function HeroSection() {
  return (
    <section>
      <DotMatrixBanner />

      <div className="screen-line-after flex border-x border-edge">
        <div className="w-[35%] shrink-0 p-2 sm:w-auto sm:p-5">
          <div className="aspect-square h-auto w-full rounded-xl border border-edge p-1 sm:size-32">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={portfolioData.name}
              src={portfolioData.avatar}
              className="h-full w-full rounded-lg object-cover"
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col justify-center gap-1.5 p-3 sm:p-5">
          <div className="flex items-center gap-2">
            <h1 className="font-pixel text-3xl leading-none font-black sm:text-5xl">
              {portfolioData.name}
            </h1>
            <VerifiedBadge />
          </div>
          <p className="font-mono text-sm leading-snug text-muted-foreground">
            {portfolioData.subtitle}
          </p>
          <span className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            <span>{portfolioData.availability}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
