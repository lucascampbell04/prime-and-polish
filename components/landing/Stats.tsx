"use client"

import { useInView } from "@/hooks/use-in-view"

const STATS = [
  { value: "2019", label: "Est." },
  { value: "847+", label: "Droids Transformed" },
  { value: "18",   label: "Premium Finishes" },
  { value: "99%",  label: "Client Satisfaction" },
]

/**
 * Bold stat strip on the brand's primary clay-red background.
 * Four oversized serif numbers stagger-in on scroll.
 */
export function Stats() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section ref={ref} className="bg-primary py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {STATS.map(({ value, label }, i) => (
            <div
              key={label}
              className="flex flex-col items-center gap-1 text-center transition-all duration-700"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(28px)",
                transitionDelay: inView ? `${i * 100}ms` : "0ms",
              }}
            >
              <span className="font-serif text-5xl font-bold text-primary-foreground md:text-6xl">
                {value}
              </span>
              <span className="font-mono text-xs uppercase tracking-[0.15em] text-primary-foreground/65">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
