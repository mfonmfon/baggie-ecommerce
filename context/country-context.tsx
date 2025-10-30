"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface CountryContextType {
  country: string
  currency: string
  setCountry: (country: string) => void
}

const CountryContext = createContext<CountryContextType | undefined>(undefined)

export const COUNTRIES = [
  { code: "US", name: "United States", currency: "USD", symbol: "$" },
  { code: "CA", name: "Canada", currency: "CAD", symbol: "C$" },
  { code: "GB", name: "United Kingdom", currency: "GBP", symbol: "£" },
  { code: "NG", name: "Nigeria", currency: "NGN", symbol: "₦" },
  { code: "ZA", name: "South Africa", currency: "ZAR", symbol: "R" },
  { code: "AU", name: "Australia", currency: "AUD", symbol: "A$" },
  { code: "DE", name: "Germany", currency: "EUR", symbol: "€" },
  { code: "FR", name: "France", currency: "EUR", symbol: "€" },
  { code: "JP", name: "Japan", currency: "JPY", symbol: "¥" },
  { code: "IN", name: "India", currency: "INR", symbol: "₹" },
]

export function CountryProvider({ children }: { children: React.ReactNode }) {
  const [country, setCountryState] = useState("US")

  useEffect(() => {
    const saved = localStorage.getItem("selectedCountry")
    if (saved) {
      setCountryState(saved)
    }
  }, [])

  const setCountry = (newCountry: string) => {
    setCountryState(newCountry)
    localStorage.setItem("selectedCountry", newCountry)
  }

  const countryData = COUNTRIES.find((c) => c.code === country) || COUNTRIES[0]

  return (
    <CountryContext.Provider value={{ country, currency: countryData.currency, setCountry }}>
      {children}
    </CountryContext.Provider>
  )
}

export function useCountry() {
  const context = useContext(CountryContext)
  if (!context) {
    throw new Error("useCountry must be used within CountryProvider")
  }
  return context
}
