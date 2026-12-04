const BARS = [28, 48, 36, 62, 44, 72, 40, 58, 34, 66, 42, 54, 30, 68, 38, 50];

export function ProductSilhouette() {
  return (
    <div
      className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-[0_1px_0_rgba(255,255,255,0.03)_inset]"
      aria-hidden="true"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-primary-brand to-primary-deep">
          <svg
            viewBox="0 0 24 24"
            className="h-10 w-10 text-on-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </div>
        <div className="min-w-0 flex-1 space-y-2 pt-1">
          <div className="h-3.5 w-3/4 rounded bg-foreground/15" />
          <div className="h-3 w-1/2 rounded bg-muted-foreground/25" />
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-brand">
              <div className="ml-0.5 h-0 w-0 border-y-[6px] border-l-10 border-y-transparent border-l-on-primary" />
            </div>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-2/5 rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex h-16 items-end gap-1.5 px-1">
        {BARS.map((height, index) => (
          <span
            key={`${height}-${index}`}
            className="waveform-bar w-full rounded-sm bg-primary/80"
            style={{
              height: `${height}%`,
              animationDelay: `${index * 0.08}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
