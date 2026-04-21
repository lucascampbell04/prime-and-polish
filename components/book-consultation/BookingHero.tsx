import Link from "next/link"
import { ArrowLeft } from "lucide-react"

/**
 * Compact dark header for the booking page.
 * Mirrors the visual language of ServiceHero without the oversized watermark.
 */
export function BookingHero() {
  return (
    <section className="bg-foreground pb-16 pt-28">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">

        {/* Breadcrumb */}
        <div style={{ animation: "pp-appear 0.5s ease-out 0.1s both" }}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-background/40 transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3" />
            Back to Home
          </Link>
        </div>

        <div className="mt-12 space-y-5">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-3"
            style={{ animation: "pp-rise-up 0.6s ease-out 0.2s both" }}
          >
            <div className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              Let's Talk
            </span>
          </div>

          {/* Title */}
          <h1
            className="font-serif text-5xl font-bold leading-[0.92] text-background md:text-6xl"
            style={{ animation: "pp-rise-up 0.7s ease-out 0.3s both" }}
          >
            Book a Consultation
          </h1>

          {/* Subtext */}
          <p
            className="max-w-md text-sm leading-relaxed text-background/65"
            style={{ animation: "pp-rise-up 0.6s ease-out 0.45s both" }}
          >
            Tell us about your droids and your vision. Our team will follow up
            within one business day to schedule a walkthrough of your facility.
          </p>
        </div>

      </div>
    </section>
  )
}
