import { Paintbrush, Sparkles, Volume2, Wrench, type LucideIcon } from "lucide-react"

export interface ServiceSpec {
  label: string
  value: string
}

export interface ServiceStep {
  step: string
  body: string
}

export interface Service {
  slug: string
  number: string
  title: string
  tagline: string
  /** Short copy used on the landing page service list */
  shortDescription: string
  /** Opening paragraph for the dedicated service page */
  longDescription: string
  deliverables: string[]
  process: ServiceStep[]
  specs: ServiceSpec[]
  icon: LucideIcon
}

export const SERVICES: Service[] = [
  {
    slug: "custom-paint-jobs",
    number: "01",
    title: "Custom Paint Jobs",
    tagline: "Every coat tells a story.",
    shortDescription:
      "Full-body colour treatments using industrial-grade lacquers, matte clears, and specialty iridescent finishes that survive the harshest factory floors.",
    longDescription:
      "We treat each droid like a custom vehicle — stripping back to bare chassis, priming with precision, and applying your chosen colour in our dust-free spray booth. Our industrial coatings are formulated to withstand extreme temperature cycling, chemical exposure, and mechanical abrasion without fading or cracking. The result is a finish that looks as precise on Day 1,000 as it did on Day 1.",
    deliverables: [
      "Full-body base coat + clear coat",
      "Up to 3-tone custom colour mixing",
      "Matte, satin, or gloss topcoat options",
      "Specialty iridescent and metallic finishes available",
      "Touch-up kit included with every job",
      "12-month finish warranty",
    ],
    process: [
      {
        step: "Disassembly",
        body: "Panels and accessories are carefully removed, catalogued, and stored before work begins.",
      },
      {
        step: "Surface Prep",
        body: "Chemical stripping, multi-stage sanding, and primer coats create a flawless, pore-free base.",
      },
      {
        step: "Colour Application",
        body: "Your chosen colour is applied in controlled passes inside our sealed, filtered spray booth.",
      },
      {
        step: "Clear Coat & Polish",
        body: "A protective seal is applied, then hand-polished to your specified sheen level.",
      },
    ],
    specs: [
      { label: "Finish Options",   value: "Gloss · Satin · Matte · Metallic · Iridescent" },
      { label: "Colour Matching",  value: "RAL, Pantone, or custom mix" },
      { label: "Turnaround",       value: "5–10 business days" },
      { label: "Warranty",         value: "12 months on finish" },
    ],
    icon: Paintbrush,
  },

  {
    slug: "chrome-plating",
    number: "02",
    title: "Chrome Plating",
    tagline: "Mirror-bright, built to last.",
    shortDescription:
      "Mirror-finish electroplating for joints, chassis panels, and end-effectors. Where function meets unmistakable presence.",
    longDescription:
      "Our electroplating process bonds a chrome layer directly to your droid's metal and plastic components through a series of chemical baths, each one building on the last. The result is a surface that is simultaneously reflective, corrosion-resistant, and structurally reinforced. Chrome plating doesn't just change how a droid looks — it changes how it commands a room.",
    deliverables: [
      "Full or partial chassis chrome treatment",
      "Decorative or hard chrome options",
      "Nickel under-layer for maximum corrosion resistance",
      "Mirror-finish hand-buffing to zero visible swirl",
      "Certificate of plating specification",
      "Touch-up protocol documentation",
    ],
    process: [
      {
        step: "Part Preparation",
        body: "All surfaces are degreased, polished, and micro-etched to maximise adhesion.",
      },
      {
        step: "Copper Strike",
        body: "A copper base layer fills surface irregularities and promotes long-term bond strength.",
      },
      {
        step: "Nickel Under-layer",
        body: "A nickel coat provides the corrosion barrier before the chrome is deposited.",
      },
      {
        step: "Chrome Electroplating",
        body: "The final chrome layer is deposited, then hand-buffed to a flawless mirror finish.",
      },
    ],
    specs: [
      { label: "Plating Types",     value: "Decorative · Hard · Tri-Chrome" },
      { label: "Substrates",        value: "Steel, Aluminium, ABS Plastic" },
      { label: "Turnaround",        value: "7–14 business days" },
      { label: "Corrosion Rating",  value: "CASS 96hr+" },
    ],
    icon: Sparkles,
  },

  {
    slug: "voice-module-upgrades",
    number: "03",
    title: "Voice Module Upgrades",
    tagline: "Heard, understood, welcomed.",
    shortDescription:
      "Replace factory monotone alerts with warm, human-friendly vocal systems. Choose tone, cadence, and language to match your brand.",
    longDescription:
      "Factory droids communicate with beeps, alarms, and flat synthesised tones. We replace all of that with a fully custom vocal system — designed around your brand voice and tuned to feel genuinely human. Our hardware modules integrate directly with your droid's existing control architecture, requiring no firmware rewrites. Your droid's voice becomes an extension of your team culture.",
    deliverables: [
      "Custom voice synthesis module installation",
      "Up to 3 switchable personality profiles",
      "Multi-language support (12 languages)",
      "Proximity-triggered greeting system",
      "Brand phrase library programming",
      "Volume control and environmental tone calibration",
    ],
    process: [
      {
        step: "Voice Brief",
        body: "We interview your operations and brand teams to define vocabulary, tone, and personality.",
      },
      {
        step: "Module Installation",
        body: "Hardware is installed into the droid's chassis and wired to the control system.",
      },
      {
        step: "Phrase Programming",
        body: "Your custom phrase library is loaded, tested for naturalness, and refined.",
      },
      {
        step: "Environment Calibration",
        body: "Volume, proximity triggers, and response timing are tuned to your specific facility.",
      },
    ],
    specs: [
      { label: "Languages",           value: "12 languages incl. EN, ES, FR, JP, DE" },
      { label: "Personality Profiles", value: "Up to 3 switchable" },
      { label: "Response Latency",    value: "<120ms" },
      { label: "Turnaround",          value: "3–5 business days" },
    ],
    icon: Volume2,
  },

  {
    slug: "body-restoration",
    number: "04",
    title: "Body Restoration",
    tagline: "Back to form. Better than factory.",
    shortDescription:
      "Dent removal, panel replacement, and structural alignment. We return your droid to factory tolerances — then exceed them.",
    longDescription:
      "Years of operation leave marks — dented panels, scratched chassis, misaligned joints, and worn structural components. Our restoration team works with sub-millimetre precision to document every imperfection, address each one systematically, and return the droid to a condition that rivals the production line. We don't patch; we restore.",
    deliverables: [
      "Full body inspection and detailed damage report",
      "Dent removal and panel reshaping",
      "OEM or custom panel replacement",
      "Joint and hinge alignment to factory tolerance",
      "Structural integrity verification",
      "Surface prime — ready for paint or plating",
    ],
    process: [
      {
        step: "Damage Assessment",
        body: "Every imperfection is documented before a single tool is lifted.",
      },
      {
        step: "Panel Work",
        body: "Dents are pulled with specialist tooling; panels beyond repair are replaced.",
      },
      {
        step: "Structural Alignment",
        body: "All joints, hinges, and connection points are realigned and verified to specification.",
      },
      {
        step: "Surface Prime",
        body: "The restored chassis is cleaned and primed — ready for paint, plating, or direct delivery.",
      },
    ],
    specs: [
      { label: "Tolerance Range",  value: "±0.2mm structural alignment" },
      { label: "Panel Materials",  value: "OEM or custom fabricated" },
      { label: "Turnaround",       value: "5–12 business days" },
      { label: "Coverage",         value: "All major chassis types" },
    ],
    icon: Wrench,
  },
]

/** Look up a single service by slug. Returns `undefined` for unknown slugs. */
export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug)
}
