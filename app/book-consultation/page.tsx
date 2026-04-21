import type { Metadata } from "next"
import { NavBar } from "@/components/landing/NavBar"
import { Footer } from "@/components/landing/Footer"
import { BookingHero } from "@/components/book-consultation/BookingHero"
import { BookingForm } from "@/components/book-consultation/BookingForm"

export const metadata: Metadata = {
  title: "Book a Consultation — Prime & Polish",
  description:
    "Tell us about your fleet and vision. Our team will follow up within one business day.",
}

export default function BookConsultationPage() {
  return (
    <>
      <NavBar />
      <main>
        <BookingHero />
        <section className="bg-background py-16">
          <div className="mx-auto max-w-3xl px-6 lg:px-10">
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm md:p-12">
              <BookingForm />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
