"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SERVICES } from "@/lib/services"

// ── Shared input / textarea class ────────────────────────────────────────────

const inputCls =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 transition-colors duration-200 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"

const TIMELINE_OPTIONS = [
  { value: "",         label: "Select a timeline…" },
  { value: "asap",     label: "As soon as possible" },
  { value: "1mo",      label: "Within 1 month" },
  { value: "1-3mo",    label: "1–3 months" },
  { value: "3-6mo",    label: "3–6 months" },
  { value: "planning", label: "6+ months · Still planning" },
]

// ── Sub-components ────────────────────────────────────────────────────────────

/** Field label — readable size with optional required marker */
function Label({ text, required }: { text: string; required?: boolean }) {
  return (
    <p className="text-sm font-medium text-foreground">
      {text}
      {required && <span className="ml-0.5 text-primary">*</span>}
    </p>
  )
}

/** Section title with a leading accent line */
function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 border-b border-border pb-4">
      <div className="h-px w-6 shrink-0 bg-primary" />
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {children}
      </h2>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────────

/**
 * Multi-section booking form.
 *
 * Sections:
 *  1. Your Details — name, email, company, phone
 *  2. Services — clickable service chip selector
 *  3. Project Details — droid count + preferred timeline
 *  4. Message — free-text notes
 *
 * On submit it transitions to a confirmation state instead of navigating away.
 */
export function BookingForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    droids: "",
    timeline: "",
    message: "",
  })
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)

  function set(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  function toggleService(slug: string) {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    )
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  // ── Confirmation state ────────────────────────────────────────────────────

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10">
          <Check className="size-7 text-primary" strokeWidth={2.5} />
        </div>
        <h2 className="mb-3 font-serif text-3xl font-bold">We'll be in touch.</h2>
        <p className="mb-8 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Thanks for reaching out, {form.name.split(" ")[0] || "friend"}. Our team will review
          your request and follow up within one business day.
        </p>
        <Button asChild variant="outline">
          <Link href="/">← Back to Home</Link>
        </Button>
      </div>
    )
  }

  // ── Form ─────────────────────────────────────────────────────────────────

  return (
    <form onSubmit={handleSubmit} className="space-y-10">

      {/* ── 1. Your Details ── */}
      <div className="space-y-5">
        <SectionHeading>Your Details</SectionHeading>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label text="Full Name" required />
            <input
              type="text"
              required
              placeholder="Ada Lovelace"
              value={form.name}
              onChange={set("name")}
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label text="Email Address" required />
            <input
              type="email"
              required
              placeholder="ada@company.io"
              value={form.email}
              onChange={set("email")}
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label text="Company / Organisation" />
            <input
              type="text"
              placeholder="Helix Dynamics"
              value={form.company}
              onChange={set("company")}
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label text="Phone Number" />
            <input
              type="tel"
              placeholder="+1 (555) 000-0000"
              value={form.phone}
              onChange={set("phone")}
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* ── 2. Services ── */}
      <div className="space-y-5">
        <SectionHeading>Services Interested In</SectionHeading>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SERVICES.map(({ slug, title, icon: Icon }) => {
            const active = selectedServices.includes(slug)
            return (
              <button
                key={slug}
                type="button"
                onClick={() => toggleService(slug)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-left text-sm transition-all duration-200 ${
                  active
                    ? "border-primary bg-primary/8 text-primary"
                    : "border-border bg-background text-foreground/70 hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {/* Checkbox indicator */}
                <span
                  className={`flex size-4 shrink-0 items-center justify-center rounded border transition-colors duration-200 ${
                    active ? "border-primary bg-primary" : "border-border"
                  }`}
                >
                  {active && <Check className="size-2.5 text-primary-foreground" strokeWidth={3} />}
                </span>
                <Icon className="size-4 shrink-0" />
                <span className="font-medium">{title}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* ── 3. Project Details ── */}
      <div className="space-y-5">
        <SectionHeading>Project Details</SectionHeading>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label text="Number of Droids" />
            <input
              type="number"
              min={1}
              placeholder="e.g. 4"
              value={form.droids}
              onChange={set("droids")}
              className={inputCls}
            />
          </div>
          <div className="space-y-1.5">
            <Label text="Preferred Timeline" />
            <select value={form.timeline} onChange={set("timeline")} className={inputCls}>
              {TIMELINE_OPTIONS.map(({ value, label }) => (
                <option key={value} value={value} disabled={value === ""}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* ── 4. Message ── */}
      <div className="space-y-5">
        <SectionHeading>Anything Else?</SectionHeading>

        <div className="space-y-1.5">
          <Label text="Message" />
          <textarea
            rows={5}
            placeholder="Tell us about your facility, current droid models, any specific aesthetic goals, or anything else that would help us prepare…"
            value={form.message}
            onChange={set("message")}
            className={`${inputCls} resize-none`}
          />
        </div>
      </div>

      {/* ── Submit ── */}
      <div className="flex items-center justify-between gap-4 border-t border-border pt-6">
        <p className="text-xs text-muted-foreground">
          Fields marked <span className="text-primary">*</span> are required.
        </p>
        <Button type="submit" size="lg" className="h-11 shrink-0 gap-2 px-7 text-base">
          Send Request
          <ArrowRight className="size-4" />
        </Button>
      </div>

    </form>
  )
}
