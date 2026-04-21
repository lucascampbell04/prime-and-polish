import { Check } from "lucide-react"
import type { Service } from "@/lib/services"

interface Props {
  service: Service
}

/**
 * Main body section for a service page.
 *
 * Layout (desktop):
 *  - Full-width opening paragraph
 *  - Horizontal rule
 *  - Two columns: deliverables checklist (left) + service-specific process steps (right)
 */
export function ServiceDetails({ service }: Props) {
  const { longDescription, deliverables, process } = service

  return (
    <section id="details" className="bg-background py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">

        {/* Section label */}
        <div
          className="mb-10 flex items-center gap-3"
          style={{ animation: "pp-rise-up 0.6s ease-out 0.1s both" }}
        >
          <div className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            What We Offer
          </span>
        </div>

        {/* Opening description */}
        <p
          className="mb-12 max-w-2xl font-serif text-xl leading-relaxed text-foreground/80 md:text-2xl"
          style={{ animation: "pp-rise-up 0.7s ease-out 0.2s both" }}
        >
          {longDescription}
        </p>

        {/* Divider */}
        <div
          className="mb-12 h-px origin-left bg-border"
          style={{ animation: "pp-line-grow 0.9s ease-out 0.35s both" }}
        />

        {/* Two-column: deliverables + process */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Deliverables */}
          <div style={{ animation: "pp-rise-up 0.7s ease-out 0.45s both" }}>
            <h2 className="mb-6 font-serif text-2xl font-bold">What You Get</h2>
            <ul className="space-y-3">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10">
                    <Check className="size-3 text-primary" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm leading-relaxed text-foreground/75">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Process steps */}
          <div style={{ animation: "pp-rise-up 0.7s ease-out 0.55s both" }}>
            <h2 className="mb-6 font-serif text-2xl font-bold">How It's Done</h2>
            <div className="space-y-6">
              {process.map(({ step, body }, i) => (
                <div key={step} className="flex gap-4">
                  {/* Step number + vertical connector */}
                  <div className="flex flex-col items-center">
                    <div className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/5 font-mono text-[11px] font-bold text-primary">
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    {i < process.length - 1 && (
                      <div className="mt-1 w-px flex-1 border-l border-dashed border-border" />
                    )}
                  </div>
                  {/* Content */}
                  <div className="space-y-0.5 pb-2">
                    <p className="text-sm font-semibold text-foreground">{step}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
