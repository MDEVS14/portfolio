import { portfolioData } from "@/data/portfolio";
import { ExternalLinkIcon } from "./icons";
import { SectionHeader } from "./SectionHeader";

export function CertificationsSection() {
  return (
    <section>
      <SectionHeader title="Certifications & Badges" />
      <div className="border-x border-edge">
        {portfolioData.certifications.map((cert) => (
          <div key={cert.name} className="screen-line-after space-y-1 p-4">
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
          </div>
        ))}
      </div>
    </section>
  );
}
