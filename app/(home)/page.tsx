"use client"
import AboutSection from "@/components/home/about-section";
import Categories from "@/components/home/categories";
import Doctors from "@/components/home/doctors";
import Gallery from "@/components/home/gallery";
import Hero from "@/components/home/hero";
import Services from "@/components/home/services";
import TrustSection from "@/components/home/trust-section";

export default function Home() {
  return (
    <main className="bg-slate-50">
      <Hero />
      <Services />
      <TrustSection />
      <Gallery />
      <AboutSection />
      <Categories />
      <Doctors />
    </main>
  )
}
