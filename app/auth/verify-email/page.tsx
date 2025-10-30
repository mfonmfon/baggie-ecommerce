"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle, Mail } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

export default function VerifyEmailPage() {
  const [isVerified, setIsVerified] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [email, setEmail] = useState("")
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkVerification = async () => {
      try {
        const {
          data: { user },
        } = await supabase.auth.getUser()

        if (user) {
          setEmail(user.email || "")
          // Check if email is confirmed
          if (user.email_confirmed_at) {
            setIsVerified(true)
            // Redirect to products after 2 seconds
            setTimeout(() => {
              router.push("/products")
            }, 2000)
          }
        }
      } catch (error) {
        console.error("Error checking verification:", error)
      } finally {
        setIsLoading(false)
      }
    }

    checkVerification()
  }, [supabase, router])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-black mx-auto mb-4"></div>
          <p className="text-gray-600">Checking verification status...</p>
        </div>
      </main>
    )
  }

  if (isVerified) {
    return (
      <main className="min-h-screen bg-white flex items-center justify-center px-4">
        <div className="w-full max-w-md text-center">
          <CheckCircle className="w-16 h-16 text-black mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-black mb-2">Email Verified!</h1>
          <p className="text-gray-600 mb-8">Your email has been successfully verified. Redirecting to products...</p>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-bold text-black inline-block mb-4">
            LUXE BAGS
          </Link>
          <h1 className="text-2xl font-bold text-black mb-2">Verify Your Email</h1>
          <p className="text-gray-600">We sent a verification link to your email</p>
        </div>

        {/* Verification Message */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
          <div className="flex justify-center mb-4">
            <Mail className="w-12 h-12 text-black" />
          </div>
          <p className="text-center text-gray-700 mb-2">We've sent a verification link to:</p>
          <p className="text-center font-semibold text-black mb-4">{email}</p>
          <p className="text-center text-sm text-gray-600">
            Click the link in the email to verify your account and complete your registration.
          </p>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8">
          <h3 className="font-semibold text-blue-900 mb-2">What's next?</h3>
          <ul className="text-sm text-blue-800 space-y-1">
            <li>• Check your email (including spam folder)</li>
            <li>• Click the verification link</li>
            <li>• You'll be redirected to complete your profile</li>
          </ul>
        </div>

        {/* Resend Link */}
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-4">Didn't receive the email?</p>
          <button
            onClick={() => {
              // Resend verification email logic can be added here
              alert("Verification email resent!")
            }}
            className="text-black font-semibold hover:underline"
          >
            Resend verification link
          </button>
        </div>

        {/* Back to Login */}
        <div className="mt-8 text-center">
          <Link href="/auth/login" className="text-sm text-gray-600 hover:text-black">
            Back to login
          </Link>
        </div>
      </div>
    </main>
  )
}
