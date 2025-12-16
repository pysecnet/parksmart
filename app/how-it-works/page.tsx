"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Car, Check, CreditCard, Search, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/animations/stagger-children"
import { ScaleIn } from "@/components/animations/scale-in"
import { AnimatedButton } from "@/components/animations/animated-button"
import { ParallaxScroll } from "@/components/animations/parallax-scroll"
import { TextReveal } from "@/components/animations/text-reveal"
import { motion } from "framer-motion"

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      title: "Find a Parking Lot",
      description:
        "Search for parking lots near your destination. Our platform shows real-time availability and pricing information.",
      icon: <Search className="h-10 w-10 text-green-400" />,
      image: "/images/find-parking.jpg",
    },
    {
      id: 2,
      title: "Select Your Space",
      description:
        "Our computer vision technology shows you exactly which spaces are available. Choose the one that works best for you.",
      icon: <Car className="h-10 w-10 text-green-400" />,
      image: "/images/select-space.jpg",
    },
    {
      id: 3,
      title: "Book & Pay",
      description:
        "Reserve your space by selecting your arrival and departure times. Pay securely through our platform.",
      icon: <CreditCard className="h-10 w-10 text-green-400" />,
      image: "/images/payment-process.jpg",
    },
    {
      id: 4,
      title: "Park with Ease",
      description:
        "When you arrive, our system recognizes your booking. Just park in your reserved space and go about your day.",
      icon: <Check className="h-10 w-10 text-green-400" />,
      image: "/images/park-car.jpg",
    },
  ]

  const benefits = [
    {
      title: "Save Time",
      description: "No more circling around looking for parking. Find and book available spaces instantly.",
      icon: <Shield className="h-6 w-6 text-green-400" />,
    },
    {
      title: "Guaranteed Space",
      description: "Your space is reserved for you. No more uncertainty about finding parking.",
      icon: <Shield className="h-6 w-6 text-green-400" />,
    },
    {
      title: "Real-Time Updates",
      description: "Get notifications about your booking and any changes to parking availability.",
      icon: <Shield className="h-6 w-6 text-green-400" />,
    },
    {
      title: "Secure Payment",
      description: "Pay securely through our platform. No need to worry about parking meters or tickets.",
      icon: <Shield className="h-6 w-6 text-green-400" />,
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-gray-900 to-gray-950 relative">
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
        <div className="container px-4 md:px-6 relative">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <TextReveal>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                How ParkSmart Vision Works
              </h1>
            </TextReveal>
            <FadeIn delay={0.3}>
              <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Our AI-powered platform makes finding and booking parking spaces simple and stress-free.
              </p>
            </FadeIn>
            <FadeIn delay={0.5}>
              <Link href="/parking-analysis">
                <AnimatedButton className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                  See YOLO Detection in Action
                  <ArrowRight className="ml-2 h-4 w-4" />
                </AnimatedButton>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <FadeIn>
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Simple 4-Step Process
                </h2>
                <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  ParkSmart Vision makes parking hassle-free with our easy-to-follow process
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="space-y-20">
            {steps.map((step, index) => (
              <FadeIn key={step.id} delay={index * 0.1} direction={index % 2 === 0 ? "left" : "right"}>
                <div
                  className={`grid grid-cols-1 gap-6 items-center ${
                    index % 2 === 0 ? "md:grid-cols-2" : "md:grid-cols-2 md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex flex-col justify-center space-y-4 ${index % 2 !== 0 ? "md:order-2" : "md:order-1"}`}
                  >
                    <div className="flex items-center space-x-4">
                      <motion.div
                        className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        <span className="text-xl font-bold text-green-400">{step.id}</span>
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                    </div>
                    <p className="text-gray-400">{step.description}</p>
                    <motion.div
                      className="flex items-center pt-4"
                      whileHover={{ scale: 1.05, x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      {step.icon}
                    </motion.div>
                  </div>
                  <ScaleIn delay={0.2}>
                    <div
                      className={`relative h-[300px] w-full overflow-hidden rounded-xl border border-gray-800 shadow-xl shadow-green-500/5 ${
                        index % 2 !== 0 ? "md:order-1" : "md:order-2"
                      }`}
                    >
                      <Image src={step.image || "/placeholder.svg"} alt={step.title} fill className="object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50"></div>
                      <motion.div
                        className="absolute inset-0 border-2 border-green-500/0 rounded-xl"
                        animate={{
                          borderColor: ["rgba(34, 197, 94, 0)", "rgba(34, 197, 94, 0.2)", "rgba(34, 197, 94, 0)"],
                        }}
                        transition={{
                          duration: 3,
                          ease: "easeInOut",
                          repeat: Number.POSITIVE_INFINITY,
                          delay: index * 0.5,
                        }}
                      />
                    </div>
                  </ScaleIn>
                </div>
              </FadeIn>
            ))}
          </div>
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
                  src="/images/computer-vision-detail.jpg"
                  alt="Computer Vision Technology"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50"></div>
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
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                    Our Computer Vision Technology
                  </h2>
                  <p className="text-gray-400 md:text-xl/relaxed">
                    ParkSmart Vision uses YOLO (You Only Look Once) object detection to identify available parking
                    spaces in real-time with incredible accuracy.
                  </p>
                </div>
              </FadeIn>
              <StaggerChildren className="space-y-4">
                <StaggerItem>
                  <motion.div
                    className="border-l-4 border-green-500 pl-4"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <h3 className="text-xl font-bold text-white">Real-Time Detection</h3>
                    <p className="text-gray-400">
                      Our cameras continuously monitor parking lots, detecting vehicles and available spaces in
                      milliseconds.
                    </p>
                  </motion.div>
                </StaggerItem>
                <StaggerItem>
                  <motion.div
                    className="border-l-4 border-green-500 pl-4"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <h3 className="text-xl font-bold text-white">99% Accuracy</h3>
                    <p className="text-gray-400">
                      Our advanced AI algorithms ensure near-perfect detection of available spaces, even in challenging
                      lighting conditions.
                    </p>
                  </motion.div>
                </StaggerItem>
                <StaggerItem>
                  <motion.div
                    className="border-l-4 border-green-500 pl-4"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  >
                    <h3 className="text-xl font-bold text-white">Instant Updates</h3>
                    <p className="text-gray-400">
                      As soon as a space becomes available or occupied, our system updates the information in real-time.
                    </p>
                  </motion.div>
                </StaggerItem>
              </StaggerChildren>
              <FadeIn delay={0.6}>
                <div>
                  <Link href="/parking-analysis">
                    <AnimatedButton
                      variant="outline"
                      className="border-gray-700 text-gray-500 hover:bg-gray-800 hover:text-white"
                    >
                      See YOLO Detection in Action
                    </AnimatedButton>
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <FadeIn>
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Benefits of ParkSmart Vision
                </h2>
                <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Why thousands of drivers choose our platform for their parking needs
                </p>
              </div>
            </div>
          </FadeIn>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <StaggerItem key={index}>
                <motion.div
                  whileHover={{
                    y: -5,
                    boxShadow: "0 10px 25px -5px rgba(22, 163, 74, 0.1), 0 8px 10px -6px rgba(22, 163, 74, 0.1)",
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="border border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all">
                    <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
                      <motion.div
                        className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full"
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      >
                        {benefit.icon}
                      </motion.div>
                      <h3 className="text-xl font-bold text-white">{benefit.title}</h3>
                      <p className="text-gray-400">{benefit.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerChildren>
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
                Ready to Try It Yourself?
              </motion.h2>
              <p className="max-w-[600px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-gray-300">
                Join thousands of drivers who save time and reduce stress with ParkSmart Vision.
              </p>
              <div className="flex flex-col gap-2 min-[400px]:flex-row justify-center">
                <Link href="/auth/register">
                  <AnimatedButton size="lg" className="bg-white text-green-800 hover:bg-gray-200">
                    Create an Account
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </AnimatedButton>
                </Link>
                <Link href="/parking-analysis">
                  <AnimatedButton size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                    Try YOLO Demo
                  </AnimatedButton>
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-950">
        <div className="container px-4 md:px-6">
          <FadeIn>
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Frequently Asked Questions
                </h2>
                <p className="max-w-[700px] text-gray-400 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Find answers to common questions about ParkSmart Vision
                </p>
              </div>
            </div>
          </FadeIn>

          <StaggerChildren className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <StaggerItem>
              <div className="space-y-6">
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">How accurate is the computer vision system?</h3>
                  <p className="text-gray-400">
                    Our computer vision system has a 99% accuracy rate in detecting available parking spaces, even in
                    challenging lighting conditions and weather.
                  </p>
                </motion.div>
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">What happens if I arrive late for my booking?</h3>
                  <p className="text-gray-400">
                    We provide a 15-minute grace period for all bookings. If you're going to be more than 15 minutes
                    late, you can update your booking through the app.
                  </p>
                </motion.div>
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">Can I cancel my booking?</h3>
                  <p className="text-gray-400">
                    Yes, you can cancel your booking up to 1 hour before your scheduled arrival time for a full refund.
                    Cancellations within 1 hour of arrival are subject to a 50% fee.
                  </p>
                </motion.div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="space-y-6">
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">Which cities do you operate in?</h3>
                  <p className="text-gray-400">
                    We currently operate in 25 major cities across the United States, with plans to expand to 15 more
                    cities by the end of the year. Check our locations page for the full list.
                  </p>
                </motion.div>
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">How do I access my parking space?</h3>
                  <p className="text-gray-400">
                    After booking, you'll receive a QR code in the app and via email. Simply scan this code at the
                    parking lot entrance, or show it to the attendant if applicable.
                  </p>
                </motion.div>
                <motion.div
                  className="space-y-2 p-6 border border-gray-800 rounded-lg bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="text-xl font-bold text-white">Is my payment information secure?</h3>
                  <p className="text-gray-400">
                    Yes, we use industry-standard encryption and security measures to protect your payment information.
                    We never store your full credit card details on our servers.
                  </p>
                </motion.div>
              </div>
            </StaggerItem>
          </StaggerChildren>
        </div>
      </section>
    </div>
  )
}
