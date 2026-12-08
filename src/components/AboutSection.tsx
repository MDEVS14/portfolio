import Link from "next/link";
import { portfolioData } from "@/data/portfolio";
import {
  BookOpenIcon,
  ExternalLinkIcon,
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  MailIcon,
  MicIcon,
  XIcon,
  YoutubeSocialIcon,
} from "./icons";
import { SectionHeader } from "./SectionHeader";

type SocialIconType =
  | "github"
  | "linkedin"
  | "mail"
  | "mic"
  | "youtube"
  | "instagram"
  | "x";

function SocialIcon({ type }: { type: SocialIconType }) {
  switch (type) {
    case "github":
      return <GithubIcon />;
    case "linkedin":
      return <LinkedinIcon />;
    case "mail":
      return <MailIcon />;
    case "mic":
      return <MicIcon />;
    case "youtube":
      return <YoutubeSocialIcon />;
    case "instagram":
      return <InstagramIcon />;
    case "x":
      return <XIcon />;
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

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-4 rounded-full border border-edge px-4 py-2">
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

          <a
            href={portfolioData.blogUrl}
            target={portfolioData.blogUrl.startsWith("http") ? "_blank" : undefined}
            rel={portfolioData.blogUrl.startsWith("http") ? "noreferrer" : undefined}
            className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:bg-zinc-50 hover:text-foreground dark:hover:bg-zinc-900/50"
          >
            <BookOpenIcon />
            <span>Blog</span>
            <ExternalLinkIcon className="size-3" />
          </a>
        </div>
      </div>
    </section>
  );
}
