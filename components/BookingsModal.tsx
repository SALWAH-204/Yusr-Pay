import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  CheckCircle,
  AlertCircle,
  Plus,
  Eye
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'

interface BookingsModalProps {
  user: User
  onClose: () => void
}

interface Booking {
  id: string
  type: 'accommodation' | 'transportation' | 'service' | 'tour'
  title: string
  date: string
  time: string
  location: string
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed'
  price: number
  participants?: number
  description: string
  confirmationCode: string
}

export function BookingsModal({ user, onClose }: BookingsModalProps) {
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)

  const bookings: Booking[] = [
    {
      id: '1',
      type: 'accommodation',
      title: 'Makkah Hilton Hotel',
      date: '2024-12-15',
      time: '15:00',
      location: 'Makkah, near Masjid Al-Haram',
      status: 'confirmed',
      price: 850,
      participants: 2,
      description: 'Standard Double Room with Haram view, 3 nights stay',
      confirmationCode: 'HTL001234'
    },
    {
      id: '2',
      type: 'transportation',
      title: 'Airport Transfer Service',
      date: '2024-12-14',
      time: '10:30',
      location: 'King Abdulaziz International Airport',
      status: 'confirmed',
      price: 120,
      participants: 2,
      description: 'Private car transfer from airport to hotel in Makkah',
      confirmationCode: 'TRN005678'
    },
    {
      id: '3',
      type: 'tour',
      title: 'Historical Madinah Tour',
      date: '2024-12-18',
      time: '09:00',
      location: 'Madinah Al-Munawwarah',
      status: 'pending',
      price: 200,
      participants: 2,
      description: 'Guided tour of historical sites in Madinah including Quba Mosque',
      confirmationCode: 'TUR009876'
    },
    {
      id: '4',
      type: 'service',
      title: 'Umrah Guide Service',
      date: '2024-12-16',
      time: '06:00',
      location: 'Masjid Al-Haram',
      status: 'completed',
      price: 300,
      participants: 2,
      description: 'Personal Umrah guide for Tawaf and Sa\'y rituals',
      confirmationCode: 'SRV001122'
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      case 'completed':
        return 'bg-blue-100 text-blue-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'accommodation':
        return '🏨'
      case 'transportation':
        return '🚗'
      case 'service':
        return '🤝'
      case 'tour':
        return '🗺️'
      default:
        return '📅'
    }
  }

  const activeBookings = bookings.filter(b => b.status === 'confirmed' || b.status === 'pending')
  const pastBookings = bookings.filter(b => b.status === 'completed' || b.status === 'cancelled')

  if (selectedBooking) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getTypeIcon(selectedBooking.type)}</span>
                <CardTitle className="text-lg">Booking Details</CardTitle>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedBooking(null)}
                className="text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-6 space-y-4">
            <div className="text-center">
              <h3 className="text-xl font-medium text-gray-900 mb-2">
                {selectedBooking.title}
              </h3>
              <Badge className={getStatusColor(selectedBooking.status)}>
                {selectedBooking.status.toUpperCase()}
              </Badge>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Calendar className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">Date & Time</p>
                  <p className="text-gray-600">{selectedBooking.date} at {selectedBooking.time}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-gray-600">{selectedBooking.location}</p>
                </div>
              </div>

              {selectedBooking.participants && (
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium">Participants</p>
                    <p className="text-gray-600">{selectedBooking.participants} people</p>
                  </div>
                </div>
              )}

              <div className="flex items-center space-x-3">
                <span className="text-lg">💰</span>
                <div>
                  <p className="font-medium">Total Amount</p>
                  <p className="text-gray-600">{selectedBooking.price} SAR</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Description</h4>
              <p className="text-gray-600 text-sm">{selectedBooking.description}</p>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Confirmation Code</h4>
              <p className="text-blue-700 font-mono text-lg">{selectedBooking.confirmationCode}</p>
              <p className="text-blue-600 text-sm mt-1">
                Show this code when you arrive
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button variant="outline" onClick={() => setSelectedBooking(null)}>
                Back to List
              </Button>
              <Button className="bg-purple-500 hover:bg-purple-600">
                Contact Provider
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calendar className="h-6 w-6" />
              <CardTitle>My Bookings</CardTitle>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-white hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Tabs defaultValue="active" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="past">Past</TabsTrigger>
            </TabsList>

            <TabsContent value="active" className="p-6 space-y-4">
              <div className="text-center mb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-1">Current Bookings</h3>
                <p className="text-gray-600 text-sm">
                  {activeBookings.length} active booking{activeBookings.length !== 1 ? 's' : ''}
                </p>
              </div>

              {activeBookings.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">No active bookings</p>
                  <Button className="bg-purple-500 hover:bg-purple-600">
                    <Plus className="h-4 w-4 mr-2" />
                    Make New Booking
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  {activeBookings.map((booking) => (
                    <Card
                      key={booking.id}
                      className="border-2 hover:border-purple-200 transition-colors cursor-pointer"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{getTypeIcon(booking.type)}</span>
                            <div>
                              <h4 className="font-medium text-gray-900">{booking.title}</h4>
                              <p className="text-sm text-gray-600">{booking.location}</p>
                            </div>
                          </div>
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Calendar className="h-4 w-4" />
                              <span>{booking.date}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="h-4 w-4" />
                              <span>{booking.time}</span>
                            </div>
                          </div>
                          <span className="font-medium text-gray-900">{booking.price} SAR</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="past" className="p-6 space-y-4">
              <div className="text-center mb-4">
                <h3 className="text-lg font-medium text-gray-900 mb-1">Past Bookings</h3>
                <p className="text-gray-600 text-sm">
                  {pastBookings.length} completed booking{pastBookings.length !== 1 ? 's' : ''}
                </p>
              </div>

              <div className="space-y-3">
                {pastBookings.map((booking) => (
                  <Card
                    key={booking.id}
                    className="border hover:border-gray-300 transition-colors cursor-pointer opacity-75"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{getTypeIcon(booking.type)}</span>
                          <div>
                            <h4 className="font-medium text-gray-900">{booking.title}</h4>
                            <p className="text-sm text-gray-600">{booking.location}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Calendar className="h-4 w-4" />
                            <span>{booking.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                        <span className="font-medium text-gray-900">{booking.price} SAR</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}