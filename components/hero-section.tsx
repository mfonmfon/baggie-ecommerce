"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { useCountry } from "@/context/country-context"

const HERO_CONTENT: Record<string, { title: string; subtitle: string; image: string }> = {
  US: {
    title: "American Elegance",
    subtitle: "Discover premium leather bags crafted for the modern American lifestyle",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  CA: {
    title: "Canadian Craftsmanship",
    subtitle: "Experience luxury bags designed for Canadian sophistication",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  GB: {
    title: "British Heritage",
    subtitle: "Timeless elegance meets contemporary design in our exclusive collection",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  NG: {
    title: "African Luxury",
    subtitle: "Premium bags celebrating Nigerian style and sophistication",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  ZA: {
    title: "South African Pride",
    subtitle: "Handcrafted luxury bags for the discerning South African",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  AU: {
    title: "Australian Excellence",
    subtitle: "Premium leather bags for the modern Australian lifestyle",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  DE: {
    title: "German Precision",
    subtitle: "Engineered perfection in every stitch and detail",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  FR: {
    title: "French Sophistication",
    subtitle: "Parisian elegance in every collection",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  JP: {
    title: "Japanese Artistry",
    subtitle: "Minimalist design meets exceptional craftsmanship",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
  IN: {
    title: "Indian Opulence",
    subtitle: "Luxury bags celebrating Indian heritage and style",
    image: "/luxury-black-leather-bag-on-dark-background.jpg",
  },
}

export default function HeroSection() {
  const { country } = useCountry()
  const heroData = HERO_CONTENT[country] || HERO_CONTENT.US

  return (
    <section className="relative h-screen flex items-center justify-center bg-black overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <img src={heroData.image || "/placeholder.svg"} alt="Hero bag" className="w-full h-full object-cover" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-2xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance">{heroData.title}</h1>
        <p className="text-lg md:text-xl text-gray-300 mb-8 text-balance">{heroData.subtitle}</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Shop Now
          <ChevronRight size={20} />
        </Link>
      </div>
    </section>
  )
}
