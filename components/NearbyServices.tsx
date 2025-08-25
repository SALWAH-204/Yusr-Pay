import React, { useState } from 'react'
import { 
  X, 
  MapPin, 
  Star, 
  Clock, 
  Phone, 
  Navigation,
  Utensils,
  Car,
  Bed,
  ShoppingBag,
  Heart,
  Users
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'

interface NearbyServicesProps {
  location: string
  onClose: () => void
}

interface Service {
  id: string
  name: string
  category: string
  rating: number
  distance: string
  estimatedTime: string
  price: string
  description: string
  isOpen: boolean
  phone?: string
  features: string[]
}

export function NearbyServices({ location, onClose }: NearbyServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All', icon: MapPin },
    { id: 'restaurants', name: 'Food', icon: Utensils },
    { id: 'transport', name: 'Transport', icon: Car },
    { id: 'hotels', name: 'Hotels', icon: Bed },
    { id: 'shopping', name: 'Shopping', icon: ShoppingBag }
  ]

  // Mock data based on location
  const getServicesForLocation = (location: string): Service[] => {
    const baseServices = {
      'Mecca': [
        {
          id: '1',
          name: 'Al Baik Restaurant',
          category: 'restaurants',
          rating: 4.8,
          distance: '0.2 km',
          estimatedTime: '5 min walk',
          price: '15-30 SAR',
          description: 'Famous fast food chain, Halal certified',
          isOpen: true,
          phone: '+966 12 123 4567',
          features: ['Halal', 'Fast Service', 'Budget Friendly']
        },
        {
          id: '2',
          name: 'Hilton Suites Makkah',
          category: 'hotels',
          rating: 4.6,
          distance: '0.5 km',
          estimatedTime: '8 min walk',
          price: '450-800 SAR/night',
          description: 'Luxury hotel with Haram view',
          isOpen: true,
          phone: '+966 12 234 5678',
          features: ['Haram View', 'Pool', 'Spa', 'WiFi']
        },
        {
          id: '3',
          name: 'Uber/Careem',
          category: 'transport',
          rating: 4.4,
          distance: '1 min',
          estimatedTime: 'On demand',
          price: '8-25 SAR',
          description: 'Ride sharing services',
          isOpen: true,
          features: ['24/7', 'AC Cars', 'GPS Tracking']
        }
      ],
      'Mina': [
        {
          id: '4',
          name: 'Mina Food Court',
          category: 'restaurants',
          rating: 4.2,
          distance: '0.1 km',
          estimatedTime: '2 min walk',
          price: '20-50 SAR',
          description: 'Various food options for pilgrims',
          isOpen: true,
          features: ['Halal', 'Various Cuisines', 'Pilgrim Friendly']
        },
        {
          id: '5',
          name: 'Mina Medical Center',
          category: 'medical',
          rating: 4.5,
          distance: '0.3 km',
          estimatedTime: '5 min walk',
          price: 'Free',
          description: '24/7 medical assistance for pilgrims',
          isOpen: true,
          phone: '+966 12 345 6789',
          features: ['24/7', 'Emergency Care', 'Multilingual Staff']
        }
      ]
    }

    return baseServices[location as keyof typeof baseServices] || baseServices['Mecca']
  }

  const services = getServicesForLocation(location)
  
  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory)

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'restaurants': return <Utensils className="h-4 w-4" />
      case 'transport': return <Car className="h-4 w-4" />
      case 'hotels': return <Bed className="h-4 w-4" />
      case 'shopping': return <ShoppingBag className="h-4 w-4" />
      case 'medical': return <Heart className="h-4 w-4" />
      default: return <MapPin className="h-4 w-4" />
    }
  }

  const handleCallService = (phone: string) => {
    window.open(`tel:${phone}`, '_self')
  }

  const handleGetDirections = (serviceName: string) => {
    // In a real app, this would open maps with directions
    alert(`Getting directions to ${serviceName}...`)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md h-[80vh] bg-white rounded-3xl shadow-2xl flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl text-[#001F3F]">
                Services in {location}
              </CardTitle>
              <p className="text-sm text-gray-600">
                {filteredServices.length} services found
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Category Tabs */}
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-1 whitespace-nowrap ${
                  selectedCategory === category.id 
                    ? 'bg-[#00BFFF] text-white' 
                    : 'text-gray-600'
                }`}
              >
                <category.icon className="h-3 w-3" />
                <span>{category.name}</span>
              </Button>
            ))}
          </div>
        </CardHeader>

        <CardContent className="flex-1 overflow-y-auto">
          <div className="space-y-4">
            {filteredServices.map((service) => (
              <Card key={service.id} className="border border-gray-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="space-y-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          {getCategoryIcon(service.category)}
                          <h3 className="font-semibold text-[#001F3F]">{service.name}</h3>
                          <Badge 
                            variant={service.isOpen ? 'default' : 'secondary'}
                            className={service.isOpen ? 'bg-green-500' : 'bg-gray-400'}
                          >
                            {service.isOpen ? 'Open' : 'Closed'}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            <span>{service.rating}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>{service.distance}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{service.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <p className="font-semibold text-[#00BFFF]">{service.price}</p>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-gray-600">{service.description}</p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-1">
                      {service.features.map((feature, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleGetDirections(service.name)}
                        className="flex-1 bg-[#00BFFF] hover:bg-[#0099CC] text-white"
                      >
                        <Navigation className="h-3 w-3 mr-1" />
                        Directions
                      </Button>
                      
                      {service.phone && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCallService(service.phone!)}
                          className="flex-1"
                        >
                          <Phone className="h-3 w-3 mr-1" />
                          Call
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-8">
              <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No services found in this category</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}