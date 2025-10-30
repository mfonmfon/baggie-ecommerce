"use client"
import { useState } from "react"
import Link from "next/link"
import { ChevronLeft, Heart, ShoppingCart, Check } from "lucide-react"
import { useCountry } from "@/context/country-context"
import { COUNTRIES } from "@/context/country-context"
import { convertPrice } from "@/lib/currency"

interface ProductDetail {
  id: string
  name: string
  price: number
  image: string
  category: string
  rating: number
  description: string
  colors: { name: string; hex: string }[]
  sizes: string[]
  inStock: boolean
}

const PRODUCT_DETAILS: Record<string, ProductDetail> = {
  "1": {
    id: "1",
    name: "Milano Leather Tote",
    price: 1299,
    image: "/luxury-leather-tote-bag.jpg",
    category: "Totes",
    rating: 4.8,
    description:
      "The Milano Leather Tote is a timeless classic crafted from premium Italian leather. Perfect for everyday use or special occasions, this spacious tote features reinforced handles and a sophisticated silhouette.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Cognac", hex: "#8B4513" },
      { name: "Navy", hex: "#001F3F" },
      { name: "Cream", hex: "#FFFDD0" },
    ],
    sizes: ["Small", "Medium", "Large"],
    inStock: true,
  },
  "2": {
    id: "2",
    name: "Classico Crossbody",
    price: 899,
    image: "/luxury-crossbody-bag.jpg",
    category: "Crossbody",
    rating: 4.9,
    description:
      "The Classico Crossbody combines style and functionality with its adjustable strap and compact design. Made from genuine leather with a luxurious finish.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Burgundy", hex: "#800020" },
      { name: "Tan", hex: "#D2B48C" },
    ],
    sizes: ["One Size"],
    inStock: true,
  },
  "3": {
    id: "3",
    name: "Eleganza Clutch",
    price: 599,
    image: "/luxury-clutch-bag.jpg",
    category: "Clutches",
    rating: 4.7,
    description:
      "The Eleganza Clutch is the perfect evening accessory. Crafted with meticulous attention to detail, this clutch features a sleek design and premium leather construction.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Gold", hex: "#FFD700" },
      { name: "Silver", hex: "#C0C0C0" },
    ],
    sizes: ["One Size"],
    inStock: true,
  },
  "4": {
    id: "4",
    name: "Bella Hobo",
    price: 1099,
    image: "/luxury-hobo-bag.jpg",
    category: "Hobos",
    rating: 4.8,
    description:
      "The Bella Hobo offers a relaxed yet sophisticated look. With its soft leather and comfortable shoulder strap, it's ideal for both casual and professional settings.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Caramel", hex: "#A0522D" },
      { name: "Olive", hex: "#808000" },
    ],
    sizes: ["Medium", "Large"],
    inStock: true,
  },
  "5": {
    id: "5",
    name: "Sophistico Satchel",
    price: 1399,
    image: "/luxury-satchel-bag.jpg",
    category: "Satchels",
    rating: 4.9,
    description:
      "The Sophistico Satchel is a statement piece that exudes elegance. Featuring structured lines and premium craftsmanship, it's perfect for the discerning professional.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Oxblood", hex: "#4B0082" },
      { name: "Charcoal", hex: "#36454F" },
    ],
    sizes: ["Medium", "Large"],
    inStock: true,
  },
  "6": {
    id: "6",
    name: "Petite Shoulder Bag",
    price: 749,
    image: "/luxury-shoulder-bag.jpg",
    category: "Shoulder",
    rating: 4.6,
    description:
      "The Petite Shoulder Bag is a versatile accessory that works with any outfit. Its compact size and elegant design make it a must-have for any wardrobe.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Blush", hex: "#FFB6C1" },
      { name: "Taupe", hex: "#B38B6D" },
    ],
    sizes: ["One Size"],
    inStock: true,
  },
  "7": {
    id: "7",
    name: "Luxe Backpack",
    price: 1199,
    image: "/luxury-leather-backpack.jpg",
    category: "Backpacks",
    rating: 4.7,
    description:
      "The Luxe Backpack combines functionality with luxury. Perfect for travel or daily use, it features multiple compartments and premium leather construction.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Espresso", hex: "#704214" },
      { name: "Slate", hex: "#708090" },
    ],
    sizes: ["One Size"],
    inStock: true,
  },
  "8": {
    id: "8",
    name: "Timeless Briefcase",
    price: 1499,
    image: "/luxury-leather-briefcase.jpg",
    category: "Briefcases",
    rating: 4.9,
    description:
      "The Timeless Briefcase is the ultimate professional accessory. Crafted from the finest leather, it features a timeless design that will never go out of style.",
    colors: [
      { name: "Black", hex: "#000000" },
      { name: "Mahogany", hex: "#C04000" },
      { name: "Deep Brown", hex: "#654321" },
    ],
    sizes: ["Standard"],
    inStock: true,
  },
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { country, currency } = useCountry()
  const countryData = COUNTRIES.find((c) => c.code === country)
  const currencySymbol = countryData?.symbol || "$"

  const product = PRODUCT_DETAILS[params.id]
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || "")
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || "")
  const [quantity, setQuantity] = useState(1)
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <header className="border-b border-gray-200 sticky top-0 z-50 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-black">
              LUXE BAGS
            </Link>
          </div>
        </header>
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-600 text-lg">Product not found</p>
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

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

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Link href="/products" className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
          <ChevronLeft size={20} />
          Back to Products
        </Link>
      </div>

      {/* Product Detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="flex flex-col gap-4">
            <div className="bg-gray-100 rounded-lg overflow-hidden aspect-square">
              <img
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <p className="text-sm text-gray-500 mb-2">{product.category}</p>
            <h1 className="text-4xl font-bold text-black mb-4">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>
              <span className="text-gray-600">({product.rating})</span>
            </div>

            {/* Price - Using centralized currency conversion */}
            <p className="text-3xl font-bold text-black mb-6">
              {currencySymbol}
              {convertPrice(product.price, currency).toLocaleString()}
            </p>

            {/* Description */}
            <p className="text-gray-700 mb-8 leading-relaxed">{product.description}</p>

            {/* Color Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-black mb-3">Color</label>
              <div className="flex gap-3 flex-wrap">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      selectedColor === color.name ? "border-black" : "border-gray-300"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 mt-2">{selectedColor}</p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-black mb-3">Size</label>
              <div className="flex gap-3 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-300 text-black hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selection */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-black mb-3">Quantity</label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-lg font-semibold text-lg transition-all flex items-center justify-center gap-2 ${
                addedToCart ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-900"
              }`}
            >
              {addedToCart ? (
                <>
                  <Check size={24} />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingCart size={24} />
                  Add to Cart
                </>
              )}
            </button>

            {/* Wishlist Button */}
            <button className="w-full mt-3 py-3 border-2 border-gray-300 rounded-lg font-semibold text-black hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
              <Heart size={20} />
              Add to Wishlist
            </button>

            {/* Stock Status */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-700">
                {product.inStock ? (
                  <span className="text-green-600 font-semibold">✓ In Stock</span>
                ) : (
                  <span className="text-red-600 font-semibold">Out of Stock</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
