"use client"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import CountrySelector from "@/components/country-selector"
import HeroSection from "@/components/hero-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-lg font-bold text-black">LUXE BAGS</div>
          <div className="flex items-center gap-4">
            <CountrySelector />
            <Link href="/auth/login" className="text-sm font-medium text-black hover:text-gray-600">
              Sign In
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Premium Quality</h3>
            <p className="text-gray-600">Handcrafted from the finest leather and materials</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Global Shipping</h3>
            <p className="text-gray-600">Fast and secure delivery to over 150 countries</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">✓</span>
            </div>
            <h3 className="text-xl font-bold text-black mb-2">Lifetime Warranty</h3>
            <p className="text-gray-600">We stand behind every product we sell</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black text-white py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Join Our Community</h2>
          <p className="text-lg text-gray-300 mb-8 text-balance">
            Create an account to access exclusive collections and personalized recommendations
          </p>
          <Link
            href="/auth/register"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get Started
            <ChevronRight size={20} />
          </Link>
        </div>
      </section>
    </main>
  )
}
