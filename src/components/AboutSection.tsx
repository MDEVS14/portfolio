import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon, MailIcon, MicIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

function SocialIcon({
  type,
}: {
  type: "github" | "linkedin" | "mail" | "mic";
}) {
  switch (type) {
    case "github":
      return <GithubIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    case "mail":
      return <MailIcon />;
    case "mic":
      return <MicIcon />;
  }
}

export function AboutSection() {
  return (
    <section>
      <SectionHeader title="About" />
      <div className="screen-line-after border-x border-edge p-4">
        <div className="max-w-none font-mono text-sm leading-relaxed text-foreground">
          <ul className="list-disc space-y-2 pl-5">
            {portfolioData.aboutBullets.map((bullet, idx) => (
              <li key={idx}>{bullet}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4 inline-flex items-center gap-4 rounded-full border border-edge px-4 py-2">
          {portfolioData.socials.map((social) => {
            const isInternal = social.href.startsWith("/");
            if (isInternal) {
              return (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <SocialIcon type={social.icon} />
                </Link>
              );
            }
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  social.href.startsWith("mailto:") ? undefined : "noreferrer"
                }
                aria-label={social.label}
                title={social.label}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                <SocialIcon type={social.icon} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
