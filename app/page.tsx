import { NavBar } from "@/components/landing/NavBar"
import { Hero } from "@/components/landing/Hero"
import { Ticker } from "@/components/landing/Ticker"
import { Services } from "@/components/landing/Services"
import { Process } from "@/components/landing/Process"
import { Stats } from "@/components/landing/Stats"
import { Testimonials } from "@/components/landing/Testimonials"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Ticker />
        <Services />
        <Process />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  )
}
