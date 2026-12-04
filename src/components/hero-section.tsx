import Link from "next/link";
import { VibeOGramLogo } from "@/components/brand/vibeogram-logo";
import { ProductSilhouette } from "@/components/product-silhouette";
import { cn } from "@/lib/cn";

const primaryCtaClass = cn(
  "inline-flex h-11 items-center justify-center rounded-xl px-5 text-sm font-medium",
  "bg-gradient-to-br from-primary-brand to-primary-deep text-on-primary transition-opacity hover:opacity-95",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

const secondaryCtaClass = cn(
  "inline-flex h-11 items-center justify-center rounded-xl border border-border px-5 text-sm font-medium text-foreground",
  "transition-colors hover:bg-muted/40",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
);

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(160,120,255,0.12),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:py-24">
        <div className="space-y-8">
          <VibeOGramLogo
            idPrefix="hero"
            className="h-12 w-[260px] sm:h-14 sm:w-[300px]"
          />
          <div className="space-y-4">
            <h1 className="font-display max-w-xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]">
              Studio tools and social listening in one place
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
              Record and mix as an artist, then publish a finished track for
              people who follow, play, and talk about the music.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="#contact" className={primaryCtaClass}>
              Get the app
            </Link>
            <Link href="#features" className={secondaryCtaClass}>
              Explore features
            </Link>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <ProductSilhouette />
        </div>
      </div>
    </section>
  );
}
