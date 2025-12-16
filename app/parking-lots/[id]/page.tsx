import Image from "next/image"
import { Calendar, Clock, MapPin, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ParkingAnalyzer } from "@/components/yolo-detection/parking-analyzer"

export default function ParkingLotDetail({ params }: { params: { id: string } }) {
  // This would normally fetch data based on the ID
  const parkingLot = {
    id: params.id,
    name: "Downtown Central Parking",
    address: "123 Main St, Downtown",
    description:
      "Conveniently located in the heart of downtown, this parking facility offers secure and accessible parking for all your downtown needs. With 24/7 security and well-lit spaces, you can park with peace of mind.",
    rating: 4.5,
    totalSpaces: 150,
    availableSpaces: 12,
    pricePerHour: 5.99,
    openHours: "24/7",
    amenities: ["Security Cameras", "EV Charging", "Covered Parking", "Wheelchair Accessible"],
    image: "/images/downtown-parking.jpg",
  }

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12 bg-gray-950">
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              {parkingLot.name}
            </h1>
            <div className="flex items-center text-gray-400 mb-4">
              <MapPin className="h-4 w-4 mr-1 text-gray-500" />
              {parkingLot.address}
              <div className="mx-2 text-gray-600">•</div>
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 mr-1" />
                <span>{parkingLot.rating}</span>
              </div>
            </div>
          </div>

          <div className="relative h-[300px] w-full overflow-hidden rounded-xl border border-gray-800 shadow-xl shadow-green-500/5">
            <Image src={parkingLot.image || "/placeholder.svg"} alt={parkingLot.name} fill className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50"></div>
          </div>

          <Tabs defaultValue="overview" className="border-gray-800">
            <TabsList className="grid w-full grid-cols-4 bg-gray-900 border border-gray-800">
              <TabsTrigger value="overview" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Overview
              </TabsTrigger>
              <TabsTrigger value="spaces" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Parking Spaces
              </TabsTrigger>
              <TabsTrigger value="yolo" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                YOLO Analysis
              </TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Reviews
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="space-y-4 pt-4">
              <div>
                <h3 className="text-xl font-bold mb-2 text-white">About This Parking Lot</h3>
                <p className="text-gray-400">{parkingLot.description}</p>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Hours</p>
                      <p className="text-sm text-gray-400">{parkingLot.openHours}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-5 w-5 mr-2 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Rating</p>
                      <p className="text-sm text-gray-400">{parkingLot.rating} out of 5</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-2 text-white">Amenities</h3>
                <div className="grid grid-cols-2 gap-2">
                  {parkingLot.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <div className="h-2 w-2 rounded-full bg-green-400 mr-2"></div>
                      <span className="text-gray-300">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="spaces" className="pt-4">
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-white">Available Parking Spaces</h3>
                  <div className="text-sm text-gray-400">
                    {parkingLot.availableSpaces} of {parkingLot.totalSpaces} spaces available
                  </div>
                </div>

                <div className="relative border border-gray-800 rounded-lg overflow-hidden">
                  <div className="relative h-[400px] w-full">
                    <Image src="/images/parking-layout.jpg" alt="Parking Space Layout" fill className="object-cover" />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <div className="bg-gray-900/90 p-4 rounded-lg text-center max-w-md border border-gray-800">
                        <h4 className="font-bold text-lg mb-2 text-white">Computer Vision Detection</h4>
                        <p className="text-sm text-gray-400">
                          Our YOLO-powered computer vision system is actively monitoring this parking lot. Green spaces
                          are available, red spaces are occupied.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {Array.from({ length: 20 }).map((_, index) => {
                    const isAvailable = index % 3 !== 0 // Just for demo purposes
                    return (
                      <div
                        key={index}
                        className={`border rounded p-2 text-center ${
                          isAvailable ? "border-green-500 bg-green-900/20" : "border-red-500 bg-red-900/20"
                        }`}
                      >
                        <div className="font-bold text-white">Space {index + 1}</div>
                        <div className="text-xs text-gray-400">{isAvailable ? "Available" : "Occupied"}</div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </TabsContent>
            <TabsContent value="yolo" className="pt-4">
              <ParkingAnalyzer />
            </TabsContent>
            <TabsContent value="reviews" className="pt-4">
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">Customer Reviews</h3>

                {Array.from({ length: 3 }).map((_, index) => (
                  <Card key={index} className="p-4 border-gray-800 bg-gray-900/50">
                    <CardContent className="p-0 space-y-2">
                      <div className="flex justify-between">
                        <div className="font-bold text-white">John D.</div>
                        <div className="flex items-center">
                          {Array.from({ length: 5 }).map((_, starIndex) => (
                            <Star
                              key={starIndex}
                              className={`h-4 w-4 ${
                                starIndex < 4 ? "fill-yellow-400 text-yellow-400" : "text-gray-600"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="text-sm text-gray-500">2 weeks ago</div>
                      <p className="text-gray-300">
                        Great parking location. Easy to find a spot with the app and the computer vision system was
                        accurate. Will use again!
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
              <CardContent className="p-6 space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-white">${parkingLot.pricePerHour}</div>
                  <div className="text-sm text-gray-400">per hour</div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-gray-300">
                      Date
                    </Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                      <Input
                        id="date"
                        type="date"
                        className="pl-10 bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="start-time" className="text-gray-300">
                        Start Time
                      </Label>
                      <Select defaultValue="09:00">
                        <SelectTrigger className="bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-800 text-gray-100">
                          <SelectItem value="08:00">8:00 AM</SelectItem>
                          <SelectItem value="09:00">9:00 AM</SelectItem>
                          <SelectItem value="10:00">10:00 AM</SelectItem>
                          <SelectItem value="11:00">11:00 AM</SelectItem>
                          <SelectItem value="12:00">12:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="end-time" className="text-gray-300">
                        End Time
                      </Label>
                      <Select defaultValue="17:00">
                        <SelectTrigger className="bg-gray-900 border-gray-800 text-gray-100 focus:border-green-500 focus:ring-green-500">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-800 text-gray-100">
                          <SelectItem value="16:00">4:00 PM</SelectItem>
                          <SelectItem value="17:00">5:00 PM</SelectItem>
                          <SelectItem value="18:00">6:00 PM</SelectItem>
                          <SelectItem value="19:00">7:00 PM</SelectItem>
                          <SelectItem value="20:00">8:00 PM</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-800">
                    <div className="flex justify-between mb-2 text-gray-300">
                      <span>8 hours parking</span>
                      <span>${(parkingLot.pricePerHour * 8).toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between mb-2 text-gray-300">
                      <span>Service fee</span>
                      <span>$2.50</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-800 text-white">
                      <span>Total</span>
                      <span>${(parkingLot.pricePerHour * 8 + 2.5).toFixed(2)}</span>
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
