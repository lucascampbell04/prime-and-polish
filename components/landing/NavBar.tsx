import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/landing/ThemeToggle"

/**
 * Floating pill navigation bar with glass-morphism backdrop.
 * Sits fixed at the top of every page section.
 *
 * All links use absolute paths (e.g. /#services) so they work correctly
 * both on the homepage and on nested service pages.
 */
export function NavBar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav className="mx-auto max-w-6xl rounded-2xl border border-border/40 bg-background/70 px-6 py-3 shadow-sm backdrop-blur-md">
        <div className="flex items-center justify-between">

          {/* Wordmark */}
          <Link href="/" className="font-serif text-lg font-bold tracking-tight">
            Prime <span className="text-primary">&amp;</span> Polish
          </Link>

          {/* Mid links — hidden on small screens */}
          <div className="hidden items-center gap-8 md:flex">
            {(
              [
                { label: "Services", href: "/#services" },
                { label: "Process",  href: "/#process"  },
                { label: "Reviews",  href: "/#reviews"  },
              ] as const
            ).map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Theme + CTA */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button size="sm" asChild>
              <Link href="/book-consultation">Book Consultation</Link>
            </Button>
          </div>

        </div>
      </nav>
    </header>
  )
}
