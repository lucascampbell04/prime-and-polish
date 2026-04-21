"use client"

import { useInView } from "@/hooks/use-in-view"

const STEPS = [
  {
    number: "01",
    title: "Intake & Assessment",
    body: "Our specialists perform a full structural and aesthetic evaluation — cataloguing surface wear, joint tolerances, and your vision for the finished droid.",
  },
  {
    number: "02",
    title: "The Workshop",
    body: "In our climate-controlled facility, artisan technicians apply every upgrade with precision tooling, ensuring flawless adhesion, alignment, and finish.",
  },
  {
    number: "03",
    title: "The Reveal",
    body: "Your transformed droid emerges to a formal unveiling. We hand over a full service record, finish specifications, and long-term care instructions.",
  },
]

/**
 * Three-step process section.
 *
 * Desktop: badges sit in a shared row with a full-width dashed rule drawn
 * behind them. The rule passes through each badge's vertical center so the
 * line appears to connect them cleanly regardless of column gaps.
 *
 * Mobile: vertically stacked with a left-edge connector.
 */
export function Process() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section id="process" ref={ref} className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">

        {/* Section header */}
        <div
          className="mb-16 flex flex-col gap-3 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              How It Works
            </span>
          </div>
          <h2 className="font-serif text-4xl font-bold md:text-5xl">
            The Transformation
          </h2>
        </div>

        {/* ── Desktop layout ── */}
        <div className="hidden md:block">

          {/* Badge row — the dashed rule spans full width, badges float on top */}
          <div
            className="relative mb-10 grid grid-cols-3 transition-all duration-700"
            style={{
              opacity: inView ? 1 : 0,
              transitionDelay: inView ? "200ms" : "0ms",
            }}
          >
            {/*
              Full-width dashed rule sitting at the vertical center of the badges.
              size-12 badges = 48px tall → center = 24px = top-6.
              The rule extends edge-to-edge; bg-background on each badge covers
              the portion of the line that would otherwise overlap the circle.
            */}
            <div className="absolute inset-x-0 top-6 border-t border-dashed border-border" />

            {STEPS.map(({ number }, i) => (
              <div
                key={number}
                className="flex flex-col items-center"
                style={{
                  transitionDelay: inView ? `${i * 120 + 250}ms` : "0ms",
                }}
              >
                <div className="relative z-10 flex size-12 items-center justify-center rounded-full border-2 border-primary bg-background font-mono text-sm font-bold text-primary shadow-sm">
                  {number}
                </div>
              </div>
            ))}
          </div>

          {/* Content row */}
          <div className="grid grid-cols-3 gap-8">
            {STEPS.map(({ number, title, body }, i) => (
              <div
                key={number}
                className="space-y-2 transition-all duration-700"
                style={{
                  opacity: inView ? 1 : 0,
                  transform: inView ? "translateY(0)" : "translateY(28px)",
                  transitionDelay: inView ? `${i * 120 + 380}ms` : "0ms",
                }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  Step {number}
                </p>
                <h3 className="font-serif text-xl font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile layout: vertical stack ── */}
        <div className="flex flex-col gap-0 md:hidden">
          {STEPS.map(({ number, title, body }, i) => (
            <div
              key={number}
              className="flex gap-5 transition-all duration-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(24px)",
                transitionDelay: inView ? `${i * 150 + 200}ms` : "0ms",
              }}
            >
              {/* Left: badge + vertical connector */}
              <div className="flex flex-col items-center">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background font-mono text-xs font-bold text-primary">
                  {number}
                </div>
                {i < STEPS.length - 1 && (
                  <div className="mt-1 w-px flex-1 border-l border-dashed border-border" />
                )}
              </div>

              {/* Right: content */}
              <div className="space-y-1.5 pb-10">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground/60">
                  Step {number}
                </p>
                <h3 className="font-serif text-xl font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
