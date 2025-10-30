"use client"

import { useState, useRef, useEffect } from "react"
import { ChevronDown } from "lucide-react"
import { useCountry, COUNTRIES } from "@/context/country-context"

const COUNTRY_FLAGS: Record<string, string> = {
  US: "🇺🇸",
  CA: "🇨🇦",
  GB: "🇬🇧",
  NG: "🇳🇬",
  ZA: "🇿🇦",
  AU: "🇦🇺",
  DE: "🇩🇪",
  FR: "🇫🇷",
  JP: "🇯🇵",
  IN: "🇮🇳",
}

export default function CountrySelector() {
  const { country, setCountry } = useCountry()
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const currentCountry = COUNTRIES.find((c) => c.code === country)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors text-sm font-medium text-black w-full bg-white"
        style={{ minWidth: "150px" }}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">{COUNTRY_FLAGS[country] || "🌍"}</span>
          <span className="truncate">{currentCountry?.name}</span>
        </div>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
          <div className="max-h-64 overflow-y-auto">
            {COUNTRIES.map((c) => (
              <button
                key={c.code}
                onClick={() => {
                  setCountry(c.code)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center gap-3 ${
                  country === c.code ? "bg-gray-100 font-semibold" : ""
                }`}
              >
                <span className="text-xl">{COUNTRY_FLAGS[c.code] || "🌍"}</span>
                <div>
                  <div className="font-medium text-black">{c.name}</div>
                  <div className="text-xs text-gray-500">{c.currency}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
