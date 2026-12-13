import { portfolioData } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-20">
      <SectionHeader title="Skills" />
      <div className="border-x border-edge">
        {portfolioData.skillGroups.map((group, idx) => (
          <div
            key={group.category}
            className="screen-line-after space-y-2.5 p-4"
          >
            <Reveal delay={idx * 70} className="space-y-2.5">
              <h3 className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center rounded-lg border border-edge bg-zinc-50 px-2 py-0.5 font-mono text-xs text-foreground transition-all hover:-translate-y-0.5 hover:border-foreground/40 dark:border-zinc-700 dark:bg-zinc-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
