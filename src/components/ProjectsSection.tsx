import { CrewPressWarmup } from "./CrewPressWarmup";
import { portfolioData } from "@/data/portfolio";
import { ExternalLinkIcon, GithubIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-20">
      <CrewPressWarmup />
      <SectionHeader title="What I've Shipped" />
      <div className="screen-line-after border-x border-edge p-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <Reveal key={project.title} delay={idx * 90} className="h-full">
            <div
              className="group/card flex h-full flex-col gap-2 overflow-hidden rounded-xl border border-dashed border-edge bg-background/50 p-3 shadow-xs transition-all hover:bg-zinc-50 dark:hover:bg-zinc-900/50"
            >
              <div className="overflow-hidden rounded-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-video h-52 w-full rounded-lg object-cover object-top transition-transform group-hover/card:scale-[1.02]"
                />
              </div>

              <h3 className="px-1 text-base leading-snug font-semibold">
                {project.title}
              </h3>

              <p className="flex-1 px-1 text-sm text-muted-foreground">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5 px-1">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-sm border border-edge bg-background px-1.5 py-0.5 text-xs text-muted-foreground shadow-xs transition-all hover:shadow-none dark:border-zinc-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-1 flex items-center border-t border-dashed border-edge pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex flex-1 items-center justify-center gap-1.5 border-r border-dashed border-edge text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <ExternalLinkIcon />
                    <span>Live link</span>
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubIcon />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
