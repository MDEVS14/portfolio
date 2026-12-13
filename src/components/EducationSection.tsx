import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-20">
      <SectionHeader title="Education" />
      <div className="border-x border-edge">
        {portfolioData.education.map((edu, idx) => (
          <div
            key={edu.institution}
            className="screen-line-after space-y-1 p-4"
          >
            <Reveal delay={idx * 80} className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                <h3 className="flex-1 text-lg leading-snug font-medium">
                  {edu.institution}
                </h3>
              </div>
              <div className="space-y-1 pl-4">
                <h4 className="font-medium">
                  {edu.credential}{" "}
                  <span className="text-muted-foreground">· {edu.status}</span>
                </h4>
                <p className="font-mono text-xs text-muted-foreground">
                  {edu.meta}
                </p>
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
