import { portfolioData } from "@/data/portfolio";
import { VerifiedBadge } from "./icons";

export function HeroSection() {
  return (
    <section>
      <div className="border-x border-edge">
        <div className="overflow-hidden p-5">
          <div className="h-full min-h-[70px] w-full bg-[radial-gradient(color-mix(in_oklab,var(--muted-foreground)_45%,transparent)_1px,transparent_0)] bg-[length:10px_10px] bg-center [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] sm:min-h-[110px]" />
        </div>
      </div>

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
            <span className="size-2 rounded-full bg-green-500" />
            <span>{portfolioData.availability}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
