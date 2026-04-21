"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useInView } from "@/hooks/use-in-view"

/**
 * Full-width closing call-to-action on a dark background.
 *
 * A faint large numeral "I" (roman for "first step") sits in the background
 * as a subtle decorative anchor. Two action buttons give visitors a clear
 * next move.
 */
export function CTA() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section ref={ref} className="relative overflow-hidden bg-foreground py-28">

      {/* Subtle P&P watermark — bottom-right corner */}
      <div
        className="pointer-events-none absolute bottom-6 right-8 select-none"
        aria-hidden
      >
        <span className="font-serif text-6xl font-bold text-background/6">
          P&amp;P
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">

        {/* Eyebrow */}
        <div
          className="mb-6 flex justify-center transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Begin the Transformation
            </span>
            <div className="h-px w-10 bg-primary" />
          </div>
        </div>

        {/* Heading */}
        <h2
          className="mb-4 font-serif text-4xl font-bold text-background transition-all duration-700 md:text-6xl"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(28px)",
            transitionDelay: inView ? "150ms" : "0ms",
          }}
        >
          Ready to Elevate Your Fleet?
        </h2>

        {/* Sub-copy */}
        <p
          className="mx-auto mb-10 max-w-md text-base leading-relaxed text-background/55 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
            transitionDelay: inView ? "250ms" : "0ms",
          }}
        >
          Transform your service droids from utility into identity. Let's
          design something your team will be proud to work beside.
        </p>

        {/* Buttons */}
        <div
          className="flex flex-col items-center justify-center gap-4 sm:flex-row transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(20px)",
            transitionDelay: inView ? "350ms" : "0ms",
          }}
        >
          <Button size="lg" className="h-12 px-8 text-base" asChild>
            <Link href="/book-consultation">Book a Consultation</Link>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="h-12 border border-background/25 px-8 text-base text-background hover:bg-background/10 hover:text-background"
            asChild
          >
            <Link href="/#services">Our Services</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
