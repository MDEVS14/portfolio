import Link from "next/link";
import { portfolioData, type VideoItem } from "@/data/portfolio";
import { ExternalLinkIcon, YoutubeIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function VideoCardBody({ video }: { video: VideoItem }) {
  return (
    <>
      <div className="overflow-hidden rounded-lg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={video.thumbnail}
          alt={video.title}
          className="aspect-video w-full object-cover transition-transform group-hover/card:scale-[1.02]"
        />
      </div>
      <h3 className="px-1 text-base leading-snug font-semibold">
        {video.title}
      </h3>
      <p className="flex-1 px-1 text-sm text-muted-foreground">
        {video.description}
      </p>
      <div className="flex flex-wrap gap-1.5 px-1">
        {video.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-sm border border-edge bg-background px-1.5 py-0.5 text-xs text-muted-foreground shadow-xs transition-all hover:shadow-none dark:border-zinc-700"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-1 flex items-center justify-center gap-2 border-t border-dashed border-edge pt-2 text-sm text-muted-foreground transition-colors group-hover/card:text-foreground">
        <YoutubeIcon />
        <span>{video.ctaLabel}</span>
      </div>
    </>
  );
}

export function VideosSection() {
  const cardClass =
    "group/card flex h-full flex-col gap-2 overflow-hidden rounded-xl border border-dashed border-edge bg-background/50 p-3 shadow-xs transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900/50";

  return (
    <section id="videos" className="scroll-mt-20">
      <SectionHeader title="Videos" />
      <div className="screen-line-after border-x border-edge p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolioData.videos.map((video, idx) => (
            <Reveal key={video.title} delay={idx * 90} className="h-full">
              {video.external ? (
                <a
                  href={video.href}
                  target="_blank"
                  rel="noreferrer"
                  className={cardClass}
                >
                  <VideoCardBody video={video} />
                </a>
              ) : (
                <Link href={video.href} className={cardClass}>
                  <VideoCardBody video={video} />
                </Link>
              )}
            </Reveal>
          ))}
        </div>

        <div className="mt-4 flex justify-center">
          <a
            href={portfolioData.youtubeChannelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-dashed border-edge bg-background/50 px-4 py-2 font-mono text-sm text-muted-foreground shadow-xs transition-all hover:bg-zinc-50 hover:text-foreground dark:hover:bg-zinc-900/50"
          >
            <YoutubeIcon />
            <span>Watch More</span>
            <ExternalLinkIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
