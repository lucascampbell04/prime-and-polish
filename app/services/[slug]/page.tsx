import { notFound } from "next/navigation"
import type { Metadata } from "next"

import { SERVICES, getService } from "@/lib/services"
import { NavBar } from "@/components/landing/NavBar"
import { Footer } from "@/components/landing/Footer"
import { ServiceHero } from "@/components/services/ServiceHero"
import { ServiceDetails } from "@/components/services/ServiceDetails"
import { ServiceSpecs } from "@/components/services/ServiceSpecs"
import { CTA } from "@/components/landing/CTA"

// ── Static generation ────────────────────────────────────────────────────────

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

// ── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  return {
    title: `${service.title} — Prime & Polish`,
    description: service.shortDescription,
  }
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getService(slug)

  if (!service) notFound()

  return (
    <>
      <NavBar />
      <main>
        <ServiceHero service={service} />
        <ServiceDetails service={service} />
        <ServiceSpecs service={service} />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
