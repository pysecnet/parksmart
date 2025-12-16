"use client"

import { useState } from "react"
import { YoloDetector } from "./yolo-detector"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { motion } from "framer-motion"
import { Car, Info, RefreshCw } from "lucide-react"

const PARKING_IMAGES = [
  {
    id: "lot1",
    name: "Downtown Parking Lot",
    url: "/images/downtown-parking.jpg",
    description: "Main downtown parking area with 45 spaces",
  },
  {
    id: "lot2",
    name: "Mall Parking Area",
    url: "/images/mall-parking.jpg",
    description: "Shopping mall parking with 120 spaces",
  },
  {
    id: "lot3",
    name: "Station Parking",
    url: "/images/station-parking.jpg",
    description: "Train station parking with 60 spaces",
  },
  {
    id: "lot4",
    name: "Underground Parking",
    url: "/images/underground-parking.jpg",
    description: "Indoor parking garage with 80 spaces",
  },
]

export function ParkingAnalyzer() {
  const [selectedImage, setSelectedImage] = useState(PARKING_IMAGES[0])
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    // Simulate analysis process
    setTimeout(() => {
      setIsAnalyzing(false)
    }, 2000)
  }

  const handleRefresh = () => {
    setRefreshKey((prev) => prev + 1)
  }

  return (
    <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-white flex items-center">
          <Car className="mr-2 h-5 w-5 text-green-400" />
          YOLO Parking Space Analyzer
        </CardTitle>
        <CardDescription className="text-gray-400">
          Real-time parking space detection using YOLO computer vision
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Tabs defaultValue={PARKING_IMAGES[0].id} className="w-full">
          <TabsList className="grid grid-cols-4 bg-gray-900 border border-gray-800">
            {PARKING_IMAGES.map((image) => (
              <TabsTrigger
                key={image.id}
                value={image.id}
                onClick={() => setSelectedImage(image)}
                className="data-[state=active]:bg-gray-800 data-[state=active]:text-white"
              >
                {image.name.split(" ")[0]}
              </TabsTrigger>
            ))}
          </TabsList>

          {PARKING_IMAGES.map((image) => (
            <TabsContent key={image.id} value={image.id} className="mt-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-2">
                    <Info className="h-5 w-5 text-green-400 mt-1" />
                    <div>
                      <h3 className="text-lg font-medium text-white">{image.name}</h3>
                      <p className="text-sm text-gray-400">{image.description}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-700 text-gray-300 hover:bg-gray-800"
                      onClick={handleRefresh}
                    >
                      <RefreshCw className="h-4 w-4 mr-2" />
                      Refresh
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0"
                      onClick={handleAnalyze}
                      disabled={isAnalyzing}
                    >
                      {isAnalyzing ? (
                        <>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                            className="mr-2"
                          >
                            <RefreshCw className="h-4 w-4" />
                          </motion.div>
                          Analyzing...
                        </>
                      ) : (
                        "Analyze Parking"
                      )}
                    </Button>
                  </div>
                </div>

                <div className="relative">
                  <YoloDetector
                    key={`${image.id}-${refreshKey}`}
                    imageUrl={image.url}
                    width={800}
                    height={500}
                    threshold={0.4}
                    className="w-full"
                  />

                  <div className="absolute bottom-4 right-4 bg-gray-900/80 text-white text-xs px-3 py-1 rounded-full border border-gray-800">
                    YOLO v4-tiny detection
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-4">
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <div className="text-sm text-gray-400">Detection Confidence</div>
                    <div className="text-xl font-bold text-white">92%</div>
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <div className="text-sm text-gray-400">Available Spaces</div>
                    <div className="text-xl font-bold text-green-400">23</div>
                  </div>
                  <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <div className="text-sm text-gray-400">Occupied Spaces</div>
                    <div className="text-xl font-bold text-red-400">17</div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div className="p-4 bg-green-900/20 border border-green-900/30 rounded-lg mt-4">
          <h4 className="font-medium text-green-400 mb-2">How YOLO Detection Works</h4>
          <p className="text-sm text-gray-300">
            Our system uses YOLO (You Only Look Once) object detection to identify vehicles and parking spaces in
            real-time. The algorithm processes the entire image in a single pass, making it extremely fast and efficient
            for real-time applications. Green boxes indicate detected vehicles, while our system maps these against
            known parking space locations to determine availability.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
