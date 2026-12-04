import { FEATURES } from "@/lib/site";

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20 border-b border-border">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built for making and listening
          </h2>
          <p className="text-base leading-relaxed text-muted-foreground">
            Two sides of the same product: a serious studio workflow, and a
            social layer for published mixes.
          </p>
        </div>

        <div className="mt-12 grid gap-0 border-t border-border md:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="space-y-3 border-b border-border py-8 md:border-b-0 md:border-r md:px-8 md:py-10 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
            >
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
