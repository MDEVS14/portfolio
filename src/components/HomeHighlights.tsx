import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { SectionHeader } from "./SectionHeader";
import { BookOpenIcon, ExternalLinkIcon } from "./icons";

export function Impact() {
  return (
    <dl aria-label="Community impact" className="screen-line-after grid grid-cols-2 border-x border-edge sm:grid-cols-4">
      {portfolioData.impact.map(({ value, label }) => (
        <div
          key={label}
          className="flex flex-col-reverse items-center gap-1 py-4 even:border-l border-edge nth-[n+3]:border-t sm:not-first:border-l sm:nth-[n+3]:border-t-0"
        >
          <dt className="text-center text-[11px] text-muted-foreground sm:text-xs">{label}</dt>
          <dd className="font-pixel text-4xl leading-none">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function FeaturedSpeaking() {
  return (
    <section id="featured-speaking">
      <SectionHeader title="Featured Talks" />
      <div className="screen-line-after border-x border-edge p-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {portfolioData.speakingEvents.filter((event) => event.featured).map((event) => (
            <article key={event.title}>
              <div className="overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={event.image}
                  alt=""
                  loading="lazy"
                  className={`aspect-video w-full object-cover ${event.imageClassName ?? ""}`}
                />
              </div>
              <h3 className="mt-3 text-sm font-semibold">{event.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{event.tags.join(" · ")}</p>
            </article>
          ))}
        </div>
        <Link href="/speaking" className="mx-auto mt-5 block w-fit rounded-full border border-edge px-4 py-1.5 text-xs hover:bg-muted">
          View all talks →
        </Link>
      </div>
    </section>
  );
}

const coverColors = [
  "bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-200",
  "bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-200",
  "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
];

export function Writing() {
  return (
    <section id="writing">
      <SectionHeader title="Writing" />
      <div className="screen-line-after grid gap-4 border-x border-edge p-4 sm:grid-cols-3">
        {portfolioData.writing.map(({ title, banner, href }, index) => {
          const content = (
            <>
              {banner ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={banner} alt="" loading="lazy" className="aspect-video w-full rounded-lg object-cover" />
              ) : (
                <div aria-hidden="true" className={`flex aspect-video items-center justify-center gap-2 rounded-lg ${coverColors[index % coverColors.length]}`}>
                  <BookOpenIcon className="size-5" />
                  <span className="font-pixel text-2xl">Article {String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
              <h3 className="mt-2 text-sm font-semibold">{title}</h3>
              <span className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                {href ? <>Read article <ExternalLinkIcon className="size-3" /></> : "Coming soon"}
              </span>
            </>
          );
          return href ? (
            <a key={title} href={href} target="_blank" rel="noreferrer" className="hover:underline">{content}</a>
          ) : (
            <article key={title}>{content}</article>
          );
        })}
        <a
          href={portfolioData.blogUrl}
          target="_blank"
          rel="noreferrer"
          className="col-span-full mx-auto mt-1 inline-flex items-center gap-1.5 rounded-full border border-edge px-4 py-1.5 text-xs hover:bg-muted"
        >
          View all articles <ExternalLinkIcon aria-hidden="true" className="size-3" />
        </a>
      </div>
    </section>
  );
}
