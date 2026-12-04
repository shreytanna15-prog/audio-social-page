import Link from "next/link";
import { VibeOGramLogo } from "@/components/brand/vibeogram-logo";
import { LEGAL_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-lowest">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <VibeOGramLogo idPrefix="footer" className="h-5 w-[140px]" />
          <p className="max-w-sm text-sm text-muted-foreground">{SITE.tagline}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {LEGAL_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
          <span className="font-mono text-xs tabular-nums text-muted-foreground/70">
            © 2026 {SITE.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
