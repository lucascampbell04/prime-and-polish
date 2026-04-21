import type { Service } from "@/lib/services"

interface Props {
  service: Service
}

/**
 * Technical specifications strip on a warm secondary background.
 * Four spec cells in a responsive grid — single column on mobile, 4-up on desktop.
 */
export function ServiceSpecs({ service }: Props) {
  const { specs } = service

  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">

        {/* Header */}
        <div
          className="mb-10 flex items-center gap-3"
          style={{ animation: "pp-rise-up 0.6s ease-out 0.1s both" }}
        >
          <div className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
            Specifications
          </span>
        </div>

        {/* Spec grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {specs.map(({ label, value }, i) => (
            <div
              key={label}
              className="rounded-xl border border-border/50 bg-card p-5 shadow-sm"
              style={{
                animation: `pp-rise-up 0.6s ease-out ${0.15 + i * 0.08}s both`,
              }}
            >
              <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {label}
              </p>
              <p className="font-serif text-base font-bold leading-snug text-foreground md:text-lg">
                {value}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
