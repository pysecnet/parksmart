"use client"

import Image from "next/image"
import Link from "next/link"
import { MapPin, Star } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { FadeIn } from "@/components/animations/fade-in"
import { StaggerChildren, StaggerItem } from "@/components/animations/stagger-children"
import { AnimatedButton } from "@/components/animations/animated-button"
import { motion } from "framer-motion"

export default function ParkingLots() {
  const parkingLots = [
    {
      id: 1,
      name: "Downtown Central Parking",
      address: "123 Main St, Downtown",
      rating: 4.5,
      availableSpaces: 12,
      pricePerHour: 5.99,
      image: "/images/downtown-parking.jpg",
    },
    {
      id: 2,
      name: "Westfield Mall Parking",
      address: "456 Shopping Ave, Westfield",
      rating: 4.2,
      availableSpaces: 25,
      pricePerHour: 3.99,
      image: "/images/mall-parking.jpg",
    },
    {
      id: 3,
      name: "Central Station Parking",
      address: "789 Transit Blvd, Central",
      rating: 4.7,
      availableSpaces: 8,
      pricePerHour: 7.99,
      image: "/images/station-parking.jpg",
    },
    {
      id: 4,
      name: "City Park Underground",
      address: "101 Park Ave, City Center",
      rating: 4.0,
      availableSpaces: 30,
      pricePerHour: 4.5,
      image: "/images/underground-parking.jpg",
    },
    {
      id: 5,
      name: "Airport Long-Term Parking",
      address: "202 Airport Way, Terminal Area",
      rating: 4.8,
      availableSpaces: 45,
      pricePerHour: 2.99,
      image: "/images/airport-parking.jpg",
    },
    {
      id: 6,
      name: "Riverside Parking Complex",
      address: "303 River Rd, Waterfront",
      rating: 4.3,
      availableSpaces: 15,
      pricePerHour: 6.5,
      image: "/images/riverside-parking.jpg",
    },
  ]

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12 bg-gray-950">
      <FadeIn>
        <h1 className="text-3xl font-bold mb-6 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
          Find Parking Near You
        </h1>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex-1">
            <motion.div whileFocus={{ scale: 1.02 }} transition={{ duration: 0.2 }}>
              <Input
                placeholder="Enter destination or address"
                className="w-full bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500"
              />
            </motion.div>
          </div>
          <div>
            <AnimatedButton className="w-full md:w-auto bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
              Search
            </AnimatedButton>
          </div>
        </div>
      </FadeIn>

      <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {parkingLots.map((lot) => (
          <StaggerItem key={lot.id}>
            <motion.div
              whileHover={{
                y: -5,
                boxShadow: "0 10px 25px -5px rgba(22, 163, 74, 0.1), 0 8px 10px -6px rgba(22, 163, 74, 0.1)",
              }}
              transition={{ duration: 0.2 }}
            >
              <Card className="overflow-hidden border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5 hover:shadow-green-500/10 hover:border-gray-700 transition-all">
                <div className="relative h-48 w-full">
                  <Image src={lot.image || "/placeholder.svg"} alt={lot.name} fill className="object-cover" />
                  <motion.div
                    className="absolute top-2 right-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-md text-sm font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                  >
                    {lot.availableSpaces} spaces available
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50"></div>
                </div>
                <CardHeader className="pb-2">
                  <h3 className="text-xl font-bold text-white">{lot.name}</h3>
                  <div className="flex items-center text-sm text-gray-400">
                    <MapPin className="h-4 w-4 mr-1 text-gray-500" />
                    {lot.address}
                  </div>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-gray-300">{lot.rating}</span>
                    </div>
                    <motion.div
                      className="font-bold text-lg text-white"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.2 }}
                    >
                      ${lot.pricePerHour}/hr
                    </motion.div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/parking-lots/${lot.id}`} className="w-full">
                    <AnimatedButton className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                      View & Book
                    </AnimatedButton>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerChildren>
    </div>
  )
}
