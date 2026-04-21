import { Paintbrush, Sparkles, Volume2, Wrench, Eye, Cpu, Star, Gem } from "lucide-react"

/**
 * Infinite-scroll marquee strip in the brand's primary clay-red.
 *
 * Each item pairs a Lucide icon with its label. Content is duplicated so the
 * CSS translateX(-50%) animation loops without a visible seam.
 */

const ITEMS = [
  { label: "Custom Paint Jobs",         Icon: Paintbrush },
  { label: "Chrome Plating",            Icon: Sparkles   },
  { label: "Voice Module Upgrades",     Icon: Volume2    },
  { label: "Body Restoration",          Icon: Wrench     },
  { label: "Optical Sensor Upgrades",   Icon: Eye        },
  { label: "Personality Chips",         Icon: Cpu        },
  { label: "Joint Polishing",           Icon: Star       },
  { label: "Premium Detailing",         Icon: Gem        },
]

function TickerItem({ label, Icon }: (typeof ITEMS)[number]) {
  return (
    <span className="inline-flex items-center gap-2.5 px-8">
      <Icon className="size-3.5 shrink-0 opacity-80" aria-hidden />
      <span>{label}</span>
    </span>
  )
}

function TickerSeparator() {
  return <span className="opacity-40 select-none">·</span>
}

export function Ticker() {
  return (
    <div className="overflow-hidden bg-primary py-4 select-none" aria-hidden>
      <div className="flex animate-ticker whitespace-nowrap">
        {/* First copy */}
        <span className="inline-flex items-center font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground">
          {ITEMS.map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <TickerItem {...item} />
              <TickerSeparator />
            </span>
          ))}
        </span>
        {/* Duplicate for seamless loop */}
        <span className="inline-flex items-center font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground" aria-hidden>
          {ITEMS.map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <TickerItem {...item} />
              <TickerSeparator />
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}
