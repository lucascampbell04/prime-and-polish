import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Service } from "@/lib/services"

interface Props {
  service: Service
}

/**
 * Full-height dark hero for an individual service page.
 *
 * Layout:
 *  - Breadcrumb back-link top-left
 *  - Service number as an oversized faint watermark
 *  - Large split serif title (title broken at natural word boundary)
 *  - Tagline in primary clay-red
 *  - CTA buttons
 *  - Service icon — large, faint — anchored to the right
 */
export function ServiceHero({ service }: Props) {
  const { number, title, tagline, icon: Icon } = service

  return (
    <section className="relative min-h-[80vh] overflow-hidden bg-foreground pb-20 pt-28 flex items-center">

      {/* Faint oversized number watermark */}
      <div
        className="pointer-events-none absolute -right-8 -top-4 select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-serif font-bold text-background/[0.04] leading-none"
          style={{ fontSize: "clamp(16rem, 30vw, 28rem)" }}
        >
          {number}
        </span>
      </div>

      {/* Large icon — faint, bottom-right */}
      <div
        className="pointer-events-none absolute bottom-8 right-10 select-none"
        aria-hidden
      >
        <Icon
          className="text-background/[0.05]"
          style={{ width: "clamp(10rem, 18vw, 18rem)", height: "clamp(10rem, 18vw, 18rem)" }}
          strokeWidth={1}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 lg:px-10">

        {/* Breadcrumb */}
        <div
          className="mb-14"
          style={{ animation: "pp-appear 0.5s ease-out 0.1s both" }}
        >
          <Link
            href="/#services"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-background/40 transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3" />
            All Services
          </Link>
        </div>

        {/* Service number + eyebrow */}
        <div
          className="mb-4 flex items-center gap-3"
          style={{ animation: "pp-rise-up 0.6s ease-out 0.2s both" }}
        >
          <span className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary">
            {number}
          </span>
          <div className="h-px w-10 bg-primary" />
        </div>

        {/* Title */}
        <h1
          className="mb-6 font-serif font-bold leading-[0.9] text-background"
          style={{
            fontSize: "clamp(3.5rem, 8vw, 7.5rem)",
            animation: "pp-rise-up 0.7s ease-out 0.3s both",
          }}
        >
          {title}
        </h1>

        {/* Tagline */}
        <p
          className="mb-10 font-serif text-xl italic text-primary md:text-2xl"
          style={{ animation: "pp-rise-up 0.6s ease-out 0.5s both" }}
        >
          "{tagline}"
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col gap-3 sm:flex-row"
          style={{ animation: "pp-rise-up 0.6s ease-out 0.65s both" }}
        >
          <Button size="lg" className="h-11 px-7 text-base" asChild>
            <Link href="/book-consultation">Book Consultation</Link>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="h-11 border border-background/20 px-7 text-base text-background hover:bg-background/10 hover:text-background"
            asChild
          >
            <a href="#details">View Details</a>
          </Button>
        </div>

      </div>
    </section>
  )
}
