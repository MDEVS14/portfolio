import { portfolioData } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-x border-edge px-4 py-4">
      <div className="mt-6 mb-6 flex flex-col gap-1.5 leading-none">
        <span className="font-mono text-xs text-muted-foreground">
          {portfolioData.footer.copyright}
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {portfolioData.footer.tagline}
        </span>
      </div>
    </footer>
  );
}
