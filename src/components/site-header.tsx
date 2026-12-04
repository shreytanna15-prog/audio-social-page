import Link from "next/link";
import { VibeOGramLogo } from "@/components/brand/vibeogram-logo";
import { NAV_ANCHORS } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6">
        <Link
          href="/"
          className="min-w-0 outline-none focus-visible:ring-1 focus-visible:ring-ring"
          aria-label="VibeOGram home"
        >
          <VibeOGramLogo idPrefix="header" className="h-5 w-[140px] sm:h-6 sm:w-[168px]" />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          {NAV_ANCHORS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
