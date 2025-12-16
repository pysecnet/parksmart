import Link from "next/link"
import Image from "next/image"
import { CalendarDays, Car, Clock, CreditCard, History, Settings, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function UserDashboard() {
  // Mock data for user dashboard
  const upcomingBookings = [
    {
      id: 1,
      parkingLot: "Downtown Central Parking",
      date: "May 20, 2025",
      startTime: "9:00 AM",
      endTime: "5:00 PM",
      status: "Confirmed",
      price: 47.92,
      image: "/images/downtown-parking.jpg",
    },
    {
      id: 2,
      parkingLot: "Westfield Mall Parking",
      date: "May 25, 2025",
      startTime: "10:00 AM",
      endTime: "2:00 PM",
      status: "Confirmed",
      price: 15.96,
      image: "/images/mall-parking.jpg",
    },
  ]

  const pastBookings = [
    {
      id: 3,
      parkingLot: "Central Station Parking",
      date: "May 10, 2025",
      startTime: "8:00 AM",
      endTime: "6:00 PM",
      status: "Completed",
      price: 63.92,
      image: "/images/station-parking.jpg",
    },
    {
      id: 4,
      parkingLot: "City Park Underground",
      date: "May 5, 2025",
      startTime: "9:00 AM",
      endTime: "1:00 PM",
      status: "Completed",
      price: 18.0,
      image: "/images/underground-parking.jpg",
    },
  ]

  const favoriteLocations = [
    {
      id: 1,
      name: "Downtown Central Parking",
      address: "123 Main St, Downtown",
      image: "/images/downtown-parking.jpg",
    },
    {
      id: 2,
      name: "Westfield Mall Parking",
      address: "456 Shopping Ave, Westfield",
      image: "/images/mall-parking.jpg",
    },
  ]

  return (
    <div className="container px-4 py-8 md:px-6 md:py-12 bg-gray-950">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            User Dashboard
          </h1>
          <p className="text-gray-400">Manage your parking bookings and account</p>
        </div>
        <Link href="/parking-lots">
          <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
            Book New Parking
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-1">
          <div className="space-y-6">
            <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-white">John Doe</CardTitle>
                <CardDescription className="text-gray-400">john.doe@example.com</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-center mb-4">
                  <div className="relative h-24 w-24 rounded-full overflow-hidden border-2 border-green-500">
                    <Image src="/images/user-avatar.jpg" alt="Profile" fill className="object-cover" />
                  </div>
                </div>
                <nav className="space-y-2">
                  <Link href="/user/dashboard" className="flex items-center p-2 rounded-md bg-gray-800 text-white">
                    <User className="mr-2 h-4 w-4 text-green-400" />
                    <span>Dashboard</span>
                  </Link>
                  <Link
                    href="/user/bookings"
                    className="flex items-center p-2 rounded-md hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                  >
                    <History className="mr-2 h-4 w-4 text-gray-500" />
                    <span>Booking History</span>
                  </Link>
                  <Link
                    href="/user/vehicles"
                    className="flex items-center p-2 rounded-md hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                  >
                    <Car className="mr-2 h-4 w-4 text-gray-500" />
                    <span>My Vehicles</span>
                  </Link>
                  <Link
                    href="/user/payment"
                    className="flex items-center p-2 rounded-md hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                  >
                    <CreditCard className="mr-2 h-4 w-4 text-gray-500" />
                    <span>Payment Methods</span>
                  </Link>
                  <Link
                    href="/user/settings"
                    className="flex items-center p-2 rounded-md hover:bg-gray-800 text-gray-300 hover:text-white transition-colors"
                  >
                    <Settings className="mr-2 h-4 w-4 text-gray-500" />
                    <span>Account Settings</span>
                  </Link>
                </nav>
              </CardContent>
            </Card>

            <Card className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5">
              <CardHeader>
                <CardTitle className="text-white">Favorite Locations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {favoriteLocations.map((location) => (
                  <Link href={`/parking-lots/${location.id}`} key={location.id}>
                    <div className="flex items-center gap-3 hover:bg-gray-800 p-2 rounded-md transition-colors">
                      <div className="relative h-12 w-12 rounded-md overflow-hidden flex-shrink-0 border border-gray-800">
                        <Image
                          src={location.image || "/placeholder.svg"}
                          alt={location.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate text-white">{location.name}</div>
                        <div className="text-xs text-gray-400 truncate">{location.address}</div>
                      </div>
                    </div>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="md:col-span-3">
          <Tabs defaultValue="upcoming" className="border-gray-800">
            <TabsList className="grid w-full grid-cols-2 bg-gray-900 border border-gray-800">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Upcoming Bookings
              </TabsTrigger>
              <TabsTrigger value="past" className="data-[state=active]:bg-gray-800 data-[state=active]:text-white">
                Past Bookings
              </TabsTrigger>
            </TabsList>
            <TabsContent value="upcoming" className="space-y-4 pt-4">
              {upcomingBookings.length > 0 ? (
                upcomingBookings.map((booking) => (
                  <Card
                    key={booking.id}
                    className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5"
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        <div className="relative h-32 md:h-auto md:w-48 flex-shrink-0">
                          <Image
                            src={booking.image || "/placeholder.svg"}
                            alt={booking.parkingLot}
                            fill
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50 md:hidden"></div>
                        </div>
                        <div className="p-4 flex-1 flex flex-col">
                          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                            <div>
                              <h3 className="font-bold text-lg text-white">{booking.parkingLot}</h3>
                              <div className="flex items-center text-sm text-gray-400">
                                <CalendarDays className="h-4 w-4 mr-1 text-gray-500" />
                                {booking.date}
                              </div>
                              <div className="flex items-center text-sm text-gray-400">
                                <Clock className="h-4 w-4 mr-1 text-gray-500" />
                                {booking.startTime} - {booking.endTime}
                              </div>
                            </div>
                            <div className="flex flex-col items-start md:items-end gap-1">
                              <div className="bg-green-900/30 text-green-400 px-2 py-1 rounded text-xs font-medium border border-green-800">
                                {booking.status}
                              </div>
                              <div className="font-bold text-white">${booking.price.toFixed(2)}</div>
                            </div>
                          </div>
                          <div className="mt-auto pt-4 flex flex-wrap gap-2">
                            <Link href={`/user/bookings/${booking.id}`}>
                              <Button
                                variant="outline"
                                size="sm"
                                className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                              >
                                View Details
                              </Button>
                            </Link>
                            <Button
                              variant="outline"
                              size="sm"
                              className="text-red-400 border-red-900/50 hover:bg-red-900/20 hover:text-red-300"
                            >
                              Cancel Booking
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <div className="text-center py-12">
                  <h3 className="text-lg font-medium text-white">No upcoming bookings</h3>
                  <p className="text-gray-400">Book a parking space to see it here</p>
                  <div className="mt-4">
                    <Link href="/parking-lots">
                      <Button className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white border-0">
                        Find Parking
                      </Button>
                    </Link>
                  </div>
                </div>
              )}
            </TabsContent>
            <TabsContent value="past" className="space-y-4 pt-4">
              {pastBookings.map((booking) => (
                <Card
                  key={booking.id}
                  className="border-gray-800 bg-gray-900/50 backdrop-blur-sm shadow-lg shadow-green-500/5"
                >
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="relative h-32 md:h-auto md:w-48 flex-shrink-0">
                        <Image
                          src={booking.image || "/placeholder.svg"}
                          alt={booking.parkingLot}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-50 md:hidden"></div>
                      </div>
                      <div className="p-4 flex-1 flex flex-col">
                        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2">
                          <div>
                            <h3 className="font-bold text-lg text-white">{booking.parkingLot}</h3>
                            <div className="flex items-center text-sm text-gray-400">
                              <CalendarDays className="h-4 w-4 mr-1 text-gray-500" />
                              {booking.date}
                            </div>
                            <div className="flex items-center text-sm text-gray-400">
                              <Clock className="h-4 w-4 mr-1 text-gray-500" />
                              {booking.startTime} - {booking.endTime}
                            </div>
                          </div>
                          <div className="flex flex-col items-start md:items-end gap-1">
                            <div className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs font-medium border border-gray-700">
                              {booking.status}
                            </div>
                            <div className="font-bold text-white">${booking.price.toFixed(2)}</div>
                          </div>
                        </div>
                        <div className="mt-auto pt-4 flex flex-wrap gap-2">
                          <Link href={`/user/bookings/${booking.id}`}>
                            <Button
                              variant="outline"
                              size="sm"
                              className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                            >
                              View Details
                            </Button>
                          </Link>
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-gray-700 text-gray-300 hover:bg-gray-800 hover:text-white"
                          >
                            Book Again
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
