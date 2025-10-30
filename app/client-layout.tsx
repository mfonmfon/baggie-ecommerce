"use client"

import type React from "react"
import { CountryProvider } from "@/context/country-context"

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return <CountryProvider>{children}</CountryProvider>
}
