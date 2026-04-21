"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { useInView } from "@/hooks/use-in-view"
import { SERVICES } from "@/lib/services"

/**
 * Editorial-style service listing on a dark background.
 *
 * Each row links to its dedicated service page. Rows stagger-in on scroll
 * and shift right on hover to invite interaction.
 */
export function Services() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section id="services" ref={ref} className="bg-foreground py-24">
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
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              What We Offer
            </span>
          </div>
          <h2 className="font-serif text-4xl font-bold text-background md:text-5xl">
            Our Services
          </h2>
        </div>

        {/* Service rows */}
        <div className="divide-y divide-background/10">
          {SERVICES.map(({ number, title, shortDescription, icon: Icon, slug }, i) => (
            <Link
              key={number}
              href={`/services/${slug}`}
              className="group flex cursor-pointer items-start gap-6 py-8 transition-all duration-500 hover:translate-x-2 md:items-center"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? "translateY(0)" : "translateY(32px)",
                transitionDelay: inView ? `${i * 100 + 150}ms` : "0ms",
              }}
            >
              {/* Oversized index */}
              <span className="font-serif text-5xl font-bold leading-none text-background/20 transition-colors duration-300 group-hover:text-primary md:text-6xl">
                {number}
              </span>

              {/* Icon */}
              <div className="mt-1 shrink-0 rounded-lg border border-background/10 bg-background/5 p-2.5 transition-colors duration-300 group-hover:border-primary/30 group-hover:bg-primary/10 md:mt-0">
                <Icon className="size-5 text-background/60 transition-colors duration-300 group-hover:text-primary" />
              </div>

              {/* Text */}
              <div className="flex-1 space-y-1">
                <h3 className="font-serif text-xl font-bold text-background transition-colors duration-300 group-hover:text-primary md:text-2xl">
                  {title}
                </h3>
                <p className="text-sm leading-relaxed text-background/55 md:max-w-lg">
                  {shortDescription}
                </p>
              </div>

              {/* Arrow */}
              <ChevronRight className="size-5 shrink-0 text-background/20 transition-all duration-300 group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
