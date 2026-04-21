import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SERVICES } from "@/lib/services"

/**
 * Site footer — brand block, service links, and a Book Consultation CTA.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-background/10 bg-foreground">
      <div className="mx-auto max-w-6xl px-6 py-14 lg:px-10">

        {/* Top row */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="font-serif text-xl font-bold text-background">
              Prime <span className="text-primary">&amp;</span> Polish
            </Link>
            <p className="max-w-[200px] text-xs leading-relaxed text-background/45">
              We transform industrial droids from cold machinery into precision-crafted works — custom finishes, chrome plating, and human-friendly voice modules.
            </p>
          </div>

          {/* Services */}
          <div className="flex flex-col gap-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/40">
              Services
            </p>
            <ul className="space-y-2">
              {SERVICES.map(({ slug, title }) => (
                <li key={slug}>
                  <Link
                    href={`/services/${slug}`}
                    className="text-sm text-background/55 transition-colors hover:text-primary"
                  >
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-background/40">
              Get Started
            </p>
            <p className="max-w-[220px] text-xs leading-relaxed text-background/45">
              Ready to transform your fleet? Book a consultation and we'll be in touch within one business day.
            </p>
            <Button size="sm" asChild className="w-fit">
              <Link href="/book-consultation">Book Consultation</Link>
            </Button>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-background/10" />

        {/* Bottom bar */}
        <p className="text-xs text-background/35">
          © {year} Prime &amp; Polish. All rights reserved.
        </p>

      </div>
    </footer>
  )
}
