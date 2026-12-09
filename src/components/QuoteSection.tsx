import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function QuoteSection() {
  return (
    <section className="screen-line-before screen-line-after flex flex-col items-center justify-center border-x border-edge px-6 py-12 text-center">
      <Reveal className="flex flex-col items-center">
        <blockquote className="mb-6 max-w-2xl text-xl font-medium italic text-zinc-700 sm:text-2xl dark:text-zinc-300">
          &ldquo;{portfolioData.quote.text}&rdquo;
        </blockquote>
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-border" />
          <span className="text-sm font-semibold tracking-wider text-zinc-500 uppercase">
            {portfolioData.quote.author}
          </span>
          <span className="h-px w-8 bg-border" />
        </div>
      </Reveal>
    </section>
  );
}
