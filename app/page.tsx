import { Header } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import { FeaturedProducts } from "@/components/landing/featured-products"
import { BestSellers } from "@/components/landing/best-sellers"
import { WhyChooseUs } from "@/components/landing/why-choose-us"
import { BakeryExperience } from "@/components/landing/bakery-experience"
import { PromoBanner } from "@/components/landing/promo-banner"
import { Branches } from "@/components/landing/branches"
import { Testimonials } from "@/components/landing/testimonials"
import { Statistics } from "@/components/landing/statistics"
import { Newsletter } from "@/components/landing/newsletter"
import { Footer } from "@/components/landing/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedProducts />
      <BestSellers />
      <WhyChooseUs />
      <BakeryExperience />
      <PromoBanner />
      <Branches />
      <Testimonials />
      <Statistics />
      <Newsletter />
      <Footer />
    </main>
  )
}
