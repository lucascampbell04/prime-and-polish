"use client"

import { useInView } from "@/hooks/use-in-view"

const TESTIMONIALS = [
  {
    quote:
      "Our warehouse droids now greet every worker by name. Employee morale jumped — we didn't expect that from a paint job.",
    author: "Mara Osei",
    role: "Director of Operations",
    company: "Helix Dynamics",
  },
  {
    quote:
      "The chrome plating on Unit-7 has become a talking point in every boardroom visit. It's a showpiece, not just a machine.",
    author: "Callum Trent",
    role: "Chief Technology Officer",
    company: "TechVault Industries",
  },
  {
    quote:
      "Prime & Polish turned our outdated service robots into brand ambassadors. Every client who visits our floor asks about them.",
    author: "Yuki Nishida",
    role: "Head of Guest Experience",
    company: "Luminary Corp",
  },
]

/**
 * Pull-quote testimonials on a warm secondary background.
 *
 * Layout uses an asymmetric two-column bento on desktop:
 *  - Left column: first testimonial (larger, hero-sized)
 *  - Right column: two stacked testimonials
 */
export function Testimonials() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section id="reviews" ref={ref} className="bg-secondary py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">

        {/* Section header */}
        <div
          className="mb-14 flex flex-col gap-3 transition-all duration-700"
          style={{
            opacity: inView ? 1 : 0,
            transform: inView ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              Client Stories
            </span>
          </div>
          <h2 className="font-serif text-4xl font-bold md:text-5xl">
            Voices of the Fleet
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">

          {/* Featured testimonial — spans 3 columns */}
          <TestimonialCard
            {...TESTIMONIALS[0]}
            className="lg:col-span-3"
            large
            delay={inView ? 150 : 0}
            inView={inView}
          />

          {/* Two smaller testimonials — span 2 columns */}
          <div className="flex flex-col gap-4 lg:col-span-2">
            <TestimonialCard
              {...TESTIMONIALS[1]}
              delay={inView ? 250 : 0}
              inView={inView}
            />
            <TestimonialCard
              {...TESTIMONIALS[2]}
              delay={inView ? 350 : 0}
              inView={inView}
            />
          </div>

        </div>
      </div>
    </section>
  )
}

/* ── Inner card ── */

interface CardProps {
  quote: string
  author: string
  role: string
  company: string
  className?: string
  large?: boolean
  delay: number
  inView: boolean
}

function TestimonialCard({ quote, author, role, company, className = "", large, delay, inView }: CardProps) {
  return (
    <div
      className={`flex flex-col justify-between rounded-2xl border border-border/60 bg-card p-7 shadow-sm transition-all duration-700 ${className}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {/* Opening quote mark */}
      <span
        className="font-serif font-bold leading-none text-primary select-none"
        style={{ fontSize: large ? "5rem" : "3.5rem", lineHeight: 1 }}
        aria-hidden
      >
        "
      </span>

      {/* Quote text */}
      <p
        className={`font-serif italic leading-snug text-card-foreground ${
          large ? "text-xl md:text-2xl" : "text-base md:text-lg"
        }`}
      >
        {quote}
      </p>

      {/* Attribution */}
      <div className="mt-6 border-t border-border/50 pt-4">
        <p className="text-sm font-semibold text-foreground">{author}</p>
        <p className="font-mono text-xs text-muted-foreground">
          {role} — {company}
        </p>
      </div>
    </div>
  )
}
