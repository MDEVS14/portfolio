"use client";

import { useState } from "react";
import { portfolioData, type BadgeGroup } from "@/data/portfolio";
import { ExternalLinkIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./SectionHeader";

function BadgeGroupRow({ group }: { group: BadgeGroup }) {
  const [expanded, setExpanded] = useState(!group.collapsible);

  return (
    <div className="screen-line-after space-y-2 p-4">
      <div className="flex items-center gap-2.5">
        <span className="size-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
        <h3 className="flex-1 text-lg leading-snug font-medium">
          {group.name}
        </h3>
        {group.profileUrl && (
          <a
            href={group.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>Profile</span>
            <ExternalLinkIcon className="size-3" />
          </a>
        )}
      </div>

      <div className="space-y-2 pl-4">
        <h4 className="font-medium">
          {group.issuer}{" "}
          <span className="text-muted-foreground">· {group.period}</span>
        </h4>
        <p className="font-mono text-xs text-muted-foreground">
          {group.summary}
        </p>

        {expanded && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {group.badges.map((badge) => (
              <a
                key={badge.label}
                href={badge.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-edge bg-zinc-50 px-2 py-0.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground dark:border-zinc-700 dark:bg-zinc-800"
              >
                <span>{badge.label}</span>
                <ExternalLinkIcon className="size-2.5" />
              </a>
            ))}
          </div>
        )}

        {group.collapsible && (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center rounded-lg border border-dashed border-edge px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:bg-zinc-50 hover:text-foreground dark:hover:bg-zinc-900/50"
          >
            {expanded
              ? "Hide badges"
              : `View ${group.badges.length} verified badges`}
          </button>
        )}
      </div>
    </div>
  );
}

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-20">
      <SectionHeader title="Certifications & Badges" />
      <div className="border-x border-edge">
        {portfolioData.certifications.map((cert, idx) => (
          <div key={cert.name} className="screen-line-after space-y-1 p-4">
            <Reveal delay={idx * 70} className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="size-1.5 shrink-0 rounded-full bg-zinc-300 dark:bg-zinc-600" />
                <h3 className="flex-1 text-lg leading-snug font-medium">
                  {cert.name}
                </h3>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <span>Verify</span>
                    <ExternalLinkIcon className="size-3" />
                  </a>
                )}
              </div>
              <div className="space-y-1 pl-4">
                <h4 className="font-medium">
                  {cert.issuer}{" "}
                  <span className="text-muted-foreground">· {cert.status}</span>
                </h4>
                <p className="font-mono text-xs text-muted-foreground">
                  {cert.meta}
                </p>
              </div>
            </Reveal>
          </div>
        ))}

        {portfolioData.badgeGroups.map((group, idx) => (
          <Reveal key={group.name} delay={(idx + 2) * 70}>
            <BadgeGroupRow group={group} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
