import Link from "next/link"
import { Button } from "@/components/ui/button"

/**
 * Wireframe robot-head SVG illustration.
 * Uses `currentColor` so it inherits the primary terracotta tint from its container.
 */
function RobotIllustration() {
  return (
    <svg
      viewBox="0 0 300 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full text-primary"
      aria-hidden
    >
      {/* Antenna stem */}
      <line x1="150" y1="40" x2="150" y2="72" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      {/* Antenna orb — pulsing fill via CSS animation */}
      <circle cx="150" cy="28" r="12" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="150" cy="28" r="5" className="animate-eye-pulse" fill="currentColor" />

      {/* Head */}
      <rect x="65" y="72" width="170" height="140" rx="12" stroke="currentColor" strokeWidth="2.5" />

      {/* Left eye */}
      <circle cx="108" cy="122" r="22" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="108" cy="122" r="11" className="animate-eye-pulse" fill="currentColor" />
      <circle cx="115" cy="115" r="4" fill="currentColor" />

      {/* Right eye */}
      <circle cx="192" cy="122" r="22" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="192" cy="122" r="11" className="animate-eye-pulse" fill="currentColor" />
      <circle cx="199" cy="115" r="4" fill="currentColor" />

      {/* Mouth grill */}
      <rect x="92" y="156" width="116" height="28" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <line x1="115" y1="156" x2="115" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <line x1="150" y1="156" x2="150" y2="184" stroke="currentColor" strokeWidth="1.5" />
      <line x1="185" y1="156" x2="185" y2="184" stroke="currentColor" strokeWidth="1.5" />

      {/* Left ear panel */}
      <rect x="38" y="98" width="27" height="68" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <line x1="38" y1="124" x2="65" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="38" y1="150" x2="65" y2="150" stroke="currentColor" strokeWidth="1.5" />

      {/* Right ear panel */}
      <rect x="235" y="98" width="27" height="68" rx="6" stroke="currentColor" strokeWidth="2.5" />
      <line x1="235" y1="124" x2="262" y2="124" stroke="currentColor" strokeWidth="1.5" />
      <line x1="235" y1="150" x2="262" y2="150" stroke="currentColor" strokeWidth="1.5" />

      {/* Corner bolt rivets on head */}
      <circle cx="78" cy="85" r="4" fill="currentColor" />
      <circle cx="222" cy="85" r="4" fill="currentColor" />
      <circle cx="78" cy="199" r="4" fill="currentColor" />
      <circle cx="222" cy="199" r="4" fill="currentColor" />

      {/* Neck with slat detail */}
      <rect x="115" y="212" width="70" height="24" rx="5" stroke="currentColor" strokeWidth="2.5" />
      <line x1="135" y1="212" x2="135" y2="236" stroke="currentColor" strokeWidth="1.5" />
      <line x1="150" y1="212" x2="150" y2="236" stroke="currentColor" strokeWidth="1.5" />
      <line x1="165" y1="212" x2="165" y2="236" stroke="currentColor" strokeWidth="1.5" />

      {/* Shoulder arc */}
      <path
        d="M44 248 Q44 268 88 268 L212 268 Q256 268 256 248"
        stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
      />
      {/* Shoulder accent lines */}
      <line x1="44" y1="258" x2="88" y2="258" stroke="currentColor" strokeWidth="1" opacity="0.45" />
      <line x1="212" y1="258" x2="256" y2="258" stroke="currentColor" strokeWidth="1" opacity="0.45" />
    </svg>
  )
}

/**
 * Full-height editorial hero.
 *
 * Layout:
 *  - Left (3/5): staggered oversized serif heading + tagline + CTAs
 *  - Right (2/5): floating robot SVG illustration
 *  - Background: faint "P & P" watermark + subtle dot grid
 *
 * Animations are pure CSS (no JS required — safe as a Server Component).
 */
export function Hero() {
  return (
    <section className="relative lg:min-h-screen overflow-hidden bg-background py-16 pt-36 lg:pb-20 lg:pt-28 flex items-center">

      {/* ── Background: faint brand watermark ── */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
        aria-hidden
      >
        <span
          className="font-serif font-bold leading-none text-primary/[0.04]"
          style={{ fontSize: "clamp(14rem, 35vw, 36rem)", transform: "rotate(-9deg)" }}
        >
          P&amp;P
        </span>
      </div>

      {/* ── Background: dot grid ── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage: "radial-gradient(circle, var(--border) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
        aria-hidden
      />

      {/* ── Main content ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-4">

          {/* Left column: typography */}
          <div className="lg:col-span-3 space-y-8">

            {/* Staggered oversized heading */}
            <div>
              <h1 className="font-serif font-bold leading-[0.88] tracking-tight">
                <span
                  className="block"
                  style={{
                    fontSize: "clamp(4rem, 9.5vw, 8.5rem)",
                    animation: "pp-rise-up 0.7s ease-out 0.25s both",
                  }}
                >
                  Prime
                </span>
                <span
                  className="block text-primary"
                  style={{
                    fontSize: "clamp(4rem, 9.5vw, 8.5rem)",
                    marginLeft: "9%",
                    animation: "pp-rise-up 0.7s ease-out 0.4s both",
                  }}
                >
                  &amp;
                </span>
                <span
                  className="block"
                  style={{
                    fontSize: "clamp(4rem, 9.5vw, 8.5rem)",
                    animation: "pp-rise-up 0.7s ease-out 0.55s both",
                  }}
                >
                  Polish
                </span>
              </h1>
            </div>

            {/* Expanding rule */}
            <div className="overflow-hidden">
              <div
                className="h-px w-full origin-left bg-border"
                style={{ animation: "pp-line-grow 0.9s ease-out 0.75s both" }}
              />
            </div>

            {/* Tagline */}
            <p
              className="max-w-sm text-sm leading-relaxed text-muted-foreground"
              style={{ animation: "pp-rise-up 0.7s ease-out 0.9s both" }}
            >
              We transform industrial droids from cold machinery into
              precision-crafted works — custom finishes, chrome plating,
              and human-friendly voice modules.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col gap-3 sm:flex-row"
              style={{ animation: "pp-rise-up 0.7s ease-out 1.05s both" }}
            >
              <Button size="lg" className="h-11 px-7 text-base" asChild>
                <Link href="/book-consultation">Book Consultation</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-11 px-7 text-base" asChild>
                <Link href="/#services">Our Services</Link>
              </Button>
            </div>
          </div>

          {/* Right column: robot illustration */}
          <div
            className="hidden lg:flex justify-center lg:col-span-2 lg:justify-end"
            style={{ animation: "pp-swell 1s ease-out 0.35s both" }}
          >
            <div className="relative w-64 lg:w-80 xl:w-96 animate-float">
              {/* Soft glow halo */}
              <div className="absolute inset-8 rounded-full bg-primary/15 blur-3xl" />
              <RobotIllustration />
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
