"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { FadeIn } from "@/components/animations/fade-in"
import { AnimatedButton } from "@/components/animations/animated-button"
import { motion } from "framer-motion"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // This would normally handle authentication
    console.log("Login attempt with:", email, password)
  }

  return (
    <div className="container flex items-center justify-center min-h-[calc(100vh-8rem)] py-12 bg-gray-950">
      <FadeIn>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          whileHover={{
            boxShadow: "0 0 25px 0px rgba(22, 163, 74, 0.1)",
          }}
        >
          <Card className="mx-auto max-w-md w-full border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
            <CardHeader className="space-y-1">
              <CardTitle className="text-2xl font-bold text-white">Sign in to your account</CardTitle>
              <CardDescription className="text-gray-400">
                Enter your email and password to access your ParkSmart account
              </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4">
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                >
                  <Label htmlFor="email" className="text-gray-300">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500"
                  />
                </motion.div>
                <motion.div
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-gray-300">
                      Password
                    </Label>
                    <Link href="/auth/forgot-password" className="text-sm text-green-400 hover:underline">
                      Forgot password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500"
                  />
                </motion.div>
                <motion.div
                  className="flex items-center space-x-2"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <Checkbox id="remember" className="border-gray-700 text-green-500" />
                  <Label htmlFor="remember" className="text-sm font-normal text-gray-300">
                    Remember me
                  </Label>
                </motion.div>
              </CardContent>
              <CardFooter className="flex flex-col">
                <motion.div
                  className="w-full"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                >
                  <AnimatedButton
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
                  >
                    Sign In
                  </AnimatedButton>
                </motion.div>
                <motion.div
                  className="mt-4 text-center text-sm text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  Don&apos;t have an account?{" "}
                  <Link href="/auth/register" className="text-green-400 hover:underline">
                    Sign up
                  </Link>
                </motion.div>
              </CardFooter>
            </form>
          </Card>
        </motion.div>
      </FadeIn>
    </div>
  )
}
