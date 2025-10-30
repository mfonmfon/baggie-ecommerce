"use client"
import Link from "next/link"
import { Heart, ShoppingCart } from "lucide-react"
import { useCountry } from "@/context/country-context"
import { COUNTRIES } from "@/context/country-context"
import { convertPrice } from "@/lib/currency"

interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
}

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Milano Leather Tote",
    price: 1299,
    image: "/luxury-leather-tote-bag.jpg",
    category: "Totes",
    rating: 4.8,
  },
  {
    id: "2",
    name: "Classico Crossbody",
    price: 899,
    image: "/luxury-crossbody-bag.jpg",
    category: "Crossbody",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Eleganza Clutch",
    price: 599,
    image: "/luxury-clutch-bag.jpg",
    category: "Clutches",
    rating: 4.7,
  },
  {
    id: "4",
    name: "Bella Hobo",
    price: 1099,
    image: "/luxury-hobo-bag.jpg",
    category: "Hobos",
    rating: 4.8,
  },
  {
    id: "5",
    name: "Sophistico Satchel",
    price: 1399,
    image: "/luxury-satchel-bag.jpg",
    category: "Satchels",
    rating: 4.9,
  },
  {
    id: "6",
    name: "Petite Shoulder Bag",
    price: 749,
    image: "/luxury-shoulder-bag.jpg",
    category: "Shoulder",
    rating: 4.6,
  },
  {
    id: "7",
    name: "Luxe Backpack",
    price: 1199,
    image: "/luxury-leather-backpack.jpg",
    category: "Backpacks",
    rating: 4.7,
  },
  {
    id: "8",
    name: "Timeless Briefcase",
    price: 1499,
    image: "/luxury-leather-briefcase.jpg",
    category: "Briefcases",
    rating: 4.9,
  },
]

export default function ProductsPage() {
  const { country, currency } = useCountry()
  const countryData = COUNTRIES.find((c) => c.code === country)
  const currencySymbol = countryData?.symbol || "$"

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 sticky top-0 z-50 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-black">
            LUXE BAGS
          </Link>
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ShoppingCart size={24} className="text-black" />
            </button>
          </div>
        </div>
      </header>

      {/* Page Title */}
      <section className="px-4 sm:px-6 lg:px-8 py-12 max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-2 text-balance">Our Collection</h1>
        <p className="text-gray-600 text-lg">Discover our curated selection of premium leather bags</p>
      </section>

      {/* Products Grid - Updated to 2 columns on mobile, 3 on tablet, 4 on desktop */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group flex flex-col h-full hover:opacity-75 transition-opacity"
            >
              {/* Product Image */}
              <div className="relative bg-gray-100 rounded-lg overflow-hidden mb-3 sm:mb-4 aspect-square">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Wishlist Button */}
                <button
                  onClick={(e) => {
                    e.preventDefault()
                  }}
                  className="absolute top-2 sm:top-3 right-2 sm:right-3 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                >
                  <Heart size={16} className="text-gray-600 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Product Info */}
              <div className="flex flex-col flex-grow">
                <p className="text-xs sm:text-sm text-gray-500 mb-1">{product.category}</p>
                <h3 className="text-sm sm:text-lg font-semibold text-black mb-2 line-clamp-2">{product.name}</h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2 sm:mb-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-xs sm:text-sm">
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">({product.rating})</span>
                </div>

                {/* Price */}
                <p className="text-base sm:text-xl font-bold text-black mt-auto">
                  {currencySymbol}
                  {convertPrice(product.price, currency).toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  )
}
