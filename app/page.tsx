"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Car, CreditCard, MapPin, Shield } from "lucide-react"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/animations/stagger-children"
import { ScaleIn } from "@/components/animations/scale-in"
import { AnimatedButton } from "@/components/animations/animated-button"
import { ParallaxScroll } from "@/components/animations/parallax-scroll"
import { TextReveal } from "@/components/animations/text-reveal"
import { motion } from "framer-motion"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-[url('/images/grid-pattern.png')] bg-center opacity-10"
          animate={{
            backgroundPosition: ["0px 0px", "100px 100px"],
          }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-emerald-500/10 mix-blend-overlay"></div>
        <div className="container px-4 md:px-6 relative">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <TextReveal>
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                    Find and Book Parking Spaces in Real-Time
                  </h1>
                </TextReveal>
                <FadeIn delay={0.3}>
                  <p className="max-w-[600px] text-gray-400 md:text-xl">
                    ParkSmart Vision uses advanced computer vision to help you find and book available parking spaces
                    instantly.
                  </p>
                </FadeIn>
              </div>
              <FadeIn delay={0.5}>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/parking-lots">
                    <AnimatedButton
                      size="lg"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
                    >
                      Find Parking Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </AnimatedButton>
                  </Link>
                  <Link href="/auth/login">
                    <AnimatedButton
                      size="lg"
                      variant="outline"
                      className="border-gray-700 text-gray-500 hover:bg-gray-800"
                    >
                      Sign In
                    </AnimatedButton>
                  </Link>
                </div>
              </FadeIn>
            </div>
            <ScaleIn delay={0.2}>
              <div className="relative h-[300px] lg:h-[400px] w-full overflow-hidden rounded-xl border border-gray-800 shadow-xl shadow-green-500/5">
                <Image src="/images/hero-parking.jpg" alt="ParkSmart Vision" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-70"></div>
                <motion.div
                  className="absolute inset-0 border-2 border-green-500/0 rounded-xl"
                  animate={{
                    borderColor: ["rgba(34, 197, 94, 0)", "rgba(34, 197, 94, 0.2)", "rgba(34, 197, 94, 0)"],
                  }}
                  transition={{
                    duration: 3,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <FadeIn>
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  How It Works
                </h2>
                <p className="max-w-[900px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Our AI-powered computer vision technology makes parking hassle-free
                </p>
              </div>
            </div>
          </FadeIn>
          <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <StaggerItem>
              <div className="flex flex-col items-center space-y-4 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all">
                <motion.div
                  className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <MapPin className="h-8 w-8 text-green-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white">Find Nearby Parking</h3>
                <p className="text-center text-gray-400">
                  Locate parking lots near your destination with real-time availability information.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col items-center space-y-4 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all">
                <motion.div
                  className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Car className="h-8 w-8 text-green-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white">Select Your Space</h3>
                <p className="text-center text-gray-400">
                  Our computer vision shows you exactly which spaces are available in real-time.
                </p>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col items-center space-y-4 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all">
                <motion.div
                  className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <CreditCard className="h-8 w-8 text-green-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white">Pay & Park</h3>
                <p className="text-center text-gray-400">
                  Book and pay for your space in advance, then simply drive in and park.
                </p>
              </div>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </section>

      {/* Technology Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-900 relative">
        <motion.div
          className="absolute inset-0 bg-[url('/images/circuit-pattern.png')] bg-center opacity-5"
          animate={{
            backgroundPosition: ["0px 0px", "50px 50px"],
          }}
          transition={{
            duration: 15,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
        <div className="container px-4 md:px-6 relative">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <ParallaxScroll speed={-0.2}>
              <div className="relative h-[300px] lg:h-[500px] w-full overflow-hidden rounded-xl border border-gray-800 shadow-xl shadow-green-500/5">
                <Image
                  src="/images/parking-technology.jpg"
                  alt="Computer Vision Technology"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-70"></div>
                <motion.div
                  className="absolute inset-0"
                  initial={{
                    background: "radial-gradient(circle at 50% 50%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                  }}
                  animate={{
                    background: [
                      "radial-gradient(circle at 30% 30%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                      "radial-gradient(circle at 70% 70%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                      "radial-gradient(circle at 30% 70%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                      "radial-gradient(circle at 70% 30%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                      "radial-gradient(circle at 30% 30%, rgba(34, 197, 94, 0.1) 0%, rgba(0, 0, 0, 0) 70%)",
                    ],
                  }}
                  transition={{
                    duration: 10,
                    ease: "easeInOut",
                    repeat: Number.POSITIVE_INFINITY,
                  }}
                />
              </div>
            </ParallaxScroll>
            <div className="flex flex-col justify-center space-y-4">
              <FadeIn direction="right">
                <div className="space-y-2">
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                    Powered by Advanced Computer Vision
                  </h2>
                  <p className="max-w-[600px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Our platform uses YOLO (You Only Look Once) object detection technology to identify available
                    parking spaces in real-time.
                  </p>
                </div>
              </FadeIn>
              <StaggerChildren className="space-y-2 text-gray-400">
                <StaggerItem>
                  <motion.div
                    className="flex items-center"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Shield className="mr-2 h-5 w-5 text-green-400" />
                    <span>Real-time space detection with 99% accuracy</span>
                  </motion.div>
                </StaggerItem>
                <StaggerItem>
                  <motion.div
                    className="flex items-center"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Shield className="mr-2 h-5 w-5 text-green-400" />
                    <span>Continuous monitoring of parking availability</span>
                  </motion.div>
                </StaggerItem>
                <StaggerItem>
                  <motion.div
                    className="flex items-center"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <Shield className="mr-2 h-5 w-5 text-green-400" />
                    <span>Secure payment processing</span>
                  </motion.div>
                </StaggerItem>
              </StaggerChildren>
              <FadeIn delay={0.6}>
                <div>
                  <Link href="/about-technology">
                    <AnimatedButton
                      variant="outline"
                      className="border-gray-700 text-gray-500 hover:bg-gray-800 hover:text-white"
                    >
                      Learn More About Our Technology
                    </AnimatedButton>
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-green-900/50 to-emerald-900/50 relative">
        <motion.div
          className="absolute inset-0 bg-[url('/images/grid-pattern.png')] bg-center opacity-10"
          animate={{
            backgroundPosition: ["0px 0px", "-50px -50px"],
          }}
          transition={{
            duration: 15,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        />
        <div className="container px-4 md:px-6 text-center relative">
          <FadeIn>
            <div className="flex flex-col items-center space-y-4 text-white">
              <motion.h2
                className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl"
                animate={{
                  textShadow: [
                    "0 0 5px rgba(34, 197, 94, 0)",
                    "0 0 15px rgba(34, 197, 94, 0.5)",
                    "0 0 5px rgba(34, 197, 94, 0)",
                  ],
                }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  repeat: Number.POSITIVE_INFINITY,
                }}
              >
                Ready to Park Smarter?
              </motion.h2>
              <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-gray-300">
                Join thousands of drivers who save time and reduce stress with ParkSmart Vision.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
                <Link href="/auth/register">
                  <AnimatedButton size="lg" className="bg-white text-green-800 hover:bg-gray-200">
                    Create an Account
                  </AnimatedButton>
                </Link>
                <Link href="/parking-lots">
                  <AnimatedButton size="lg" variant="outline" className="text-black border-white hover:bg-white/10">
                    Browse Parking Lots
                  </AnimatedButton>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
