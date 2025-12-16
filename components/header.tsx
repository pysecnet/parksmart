"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full border-b border-gray-800 bg-gray-900/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            ParkSmart Vision
          </span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link
            href="/parking-lots"
            className="text-sm font-medium text-gray-300 hover:text-green-400 transition-colors"
          >
            Find Parking
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm font-medium text-gray-300 hover:text-green-400 transition-colors"
          >
            How It Works
          </Link>
          <Link href="/pricing" className="text-sm font-medium text-gray-300 hover:text-green-400 transition-colors">
            Pricing
          </Link>
          <Link href="/contact" className="text-sm font-medium text-gray-300 hover:text-green-400 transition-colors">
            Contact
          </Link>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <Link href="/auth/login">
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-gray-100 hover:bg-gray-800">
              Sign In
            </Button>
          </Link>
          <Link href="/auth/register">
            <Button
              size="sm"
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
            >
              Register
            </Button>
          </Link>
        </div>
        <div className="md:hidden flex items-center">
          <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-300">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-gray-900/98 backdrop-blur-sm">
          <div className="container flex h-16 items-center justify-between px-4">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                ParkSmart Vision
              </span>
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} className="text-gray-300">
              <X className="h-6 w-6" />
              <span className="sr-only">Close menu</span>
            </Button>
          </div>
          <nav className="container grid gap-6 px-4 py-6">
            <Link
              href="/parking-lots"
              className="text-lg font-medium text-gray-300 hover:text-green-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Find Parking
            </Link>
            <Link
              href="/how-it-works"
              className="text-lg font-medium text-gray-300 hover:text-green-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              How It Works
            </Link>
            <Link
              href="/pricing"
              className="text-lg font-medium text-gray-300 hover:text-green-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </Link>
            <Link
              href="/contact"
              className="text-lg font-medium text-gray-300 hover:text-green-400 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>
            <div className="flex flex-col gap-2 mt-4">
              <Link href="/auth/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="outline" className="w-full border-gray-700 text-gray-300 hover:bg-gray-800">
                  Sign In
                </Button>
              </Link>
              <Link href="/auth/register" onClick={() => setIsMenuOpen(false)}>
                <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                  Register
                </Button>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
