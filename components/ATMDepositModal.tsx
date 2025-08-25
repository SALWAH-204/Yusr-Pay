import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { X, MapPin, CreditCard, AlertCircle, CheckCircle, Navigation } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Alert, AlertDescription } from './ui/alert'
import { Badge } from './ui/badge'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface ATMDepositModalProps {
  user: User
  onClose: () => void
  onSuccess?: () => void
}

interface ATMLocation {
  id: string
  name: string
  address: string
  distance: string
  available: boolean
  maxDeposit: number
  features: string[]
  coordinates: { lat: number; lng: number }
}

export function ATMDepositModal({ user, onClose, onSuccess }: ATMDepositModalProps) {
  const [amount, setAmount] = useState('')
  const [selectedATM, setSelectedATM] = useState('')
  const [depositCode, setDepositCode] = useState('')
  const [step, setStep] = useState<'select' | 'confirm' | 'success'>('select')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  
  const [atmLocations] = useState<ATMLocation[]>([
    {
      id: 'atm1',
      name: 'Alinma Bank - Masjid Al-Haram Branch',
      address: 'King Abdul Aziz Rd, Mecca 21955',
      distance: '0.5 km',
      available: true,
      maxDeposit: 50000,
      features: ['Cash Deposit', 'Multi-Currency', '24/7 Available'],
      coordinates: { lat: 21.4225, lng: 39.8262 }
    },
    {
      id: 'atm2',
      name: 'Alinma Bank - Al-Aziziyah District',
      address: 'Al-Aziziyah, Mecca 21955',
      distance: '1.2 km',
      available: true,
      maxDeposit: 30000,
      features: ['Cash Deposit', 'Receipt Printing', 'Multi-Language'],
      coordinates: { lat: 21.4267, lng: 39.8198 }
    },
    {
      id: 'atm3',
      name: 'Alinma Bank - King Abdullah Road',
      address: 'King Abdullah Rd, Mecca 21955',
      distance: '2.1 km',
      available: false,
      maxDeposit: 50000,
      features: ['Cash Deposit', 'Multi-Currency', 'Drive-Through'],
      coordinates: { lat: 21.4331, lng: 39.8156 }
    },
    {
      id: 'atm4',
      name: 'Alinma Bank - Madinah Central',
      address: 'Prince Abdul Majeed St, Madinah 42311',
      distance: '0.8 km',
      available: true,
      maxDeposit: 40000,
      features: ['Cash Deposit', 'Multi-Currency', '24/7 Available'],
      coordinates: { lat: 24.4669, lng: 39.6142 }
    },
    {
      id: 'atm5',
      name: 'Alinma Bank - Jeddah Airport',
      address: 'King Abdulaziz International Airport, Jeddah',
      distance: '45 km',
      available: true,
      maxDeposit: 25000,
      features: ['Cash Deposit', 'Multi-Currency', 'Airport Location'],
      coordinates: { lat: 21.6796, lng: 39.1564 }
    }
  ])

  useEffect(() => {
    getCurrentLocation()
  }, [])

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          })
        },
        (error) => {
          console.error('Error getting location:', error)
        }
      )
    }
  }

  const generateDepositCode = () => {
    const code = Math.random().toString(36).substr(2, 8).toUpperCase()
    setDepositCode(code)
    return code
  }

  const handleInitiateDeposit = async () => {
    if (!amount || !selectedATM) {
      setError('Please enter amount and select an ATM location')
      return
    }

    const depositAmount = parseFloat(amount)
    if (depositAmount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    if (depositAmount < 50) {
      setError('Minimum deposit amount is 50 SAR')
      return
    }

    const selectedATMDetails = atmLocations.find(atm => atm.id === selectedATM)
    if (selectedATMDetails && depositAmount > selectedATMDetails.maxDeposit) {
      setError(`Maximum deposit at this ATM is ${selectedATMDetails.maxDeposit} SAR`)
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token
      const code = generateDepositCode()

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/atm/deposit-code`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            userId: user.id,
            amount: depositAmount,
            atmId: selectedATM,
            depositCode: code,
            currency: 'SAR'
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        setStep('confirm')
      } else {
        setError(data.error || 'Failed to generate deposit code. Please try again.')
      }
    } catch (error) {
      console.error('Deposit initiation error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleConfirmDeposit = async () => {
    setLoading(true)
    
    try {
      // Simulate deposit confirmation
      await new Promise(resolve => setTimeout(resolve, 2000))
      setStep('success')
      
      setTimeout(() => {
        onSuccess?.()
        onClose()
      }, 3000)
    } catch (error) {
      setError('Deposit confirmation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedATMDetails = atmLocations.find(atm => atm.id === selectedATM)

  const openMaps = (atm: ATMLocation) => {
    const url = `https://maps.google.com/maps?q=${atm.coordinates.lat},${atm.coordinates.lng}`
    window.open(url, '_blank')
  }

  if (step === 'success') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Deposit Successful!</h3>
            <p className="text-gray-600 mb-4">
              Your cash deposit of {amount} SAR has been successfully processed and added to your YusrPay wallet.
            </p>
            <div className="bg-green-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-green-800">
                Transaction ID: {Math.random().toString(36).substr(2, 12).toUpperCase()}
              </p>
            </div>
            <Button
              onClick={onClose}
              className="w-full bg-green-500 hover:bg-green-600"
            >
              Done
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (step === 'confirm') {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CreditCard className="h-6 w-6" />
                <CardTitle>Confirm Deposit</CardTitle>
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

          <CardContent className="p-6 space-y-6">
            <div className="text-center">
              <div className="bg-green-50 p-6 rounded-lg mb-4">
                <h3 className="text-lg font-medium text-green-900 mb-2">Your Deposit Code</h3>
                <div className="text-3xl font-mono font-bold text-green-600 mb-2">
                  {depositCode}
                </div>
                <p className="text-sm text-green-700">
                  Use this code at the ATM within 10 minutes
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Amount:</span>
                <span className="font-medium">{amount} SAR</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">ATM Location:</span>
                <span className="font-medium text-sm">{selectedATMDetails?.name}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Processing Fee:</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Instructions:</h4>
              <ol className="text-sm text-blue-800 space-y-1">
                <li>1. Go to the selected ATM location</li>
                <li>2. Select "YusrPay Deposit" from the menu</li>
                <li>3. Enter the deposit code: <strong>{depositCode}</strong></li>
                <li>4. Insert your cash into the ATM</li>
                <li>5. Confirm the deposit amount</li>
              </ol>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                onClick={() => openMaps(selectedATMDetails!)}
                className="flex items-center space-x-2"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </Button>
              <Button
                onClick={handleConfirmDeposit}
                disabled={loading}
                className="bg-green-500 hover:bg-green-600"
              >
                {loading ? 'Processing...' : 'I\'ve Deposited'}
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
        <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-6 w-6" />
              <CardTitle>ATM Cash Deposit</CardTitle>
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

        <CardContent className="p-6 space-y-6">
          {error && (
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          {/* Amount Input */}
          <div className="space-y-2">
            <Label htmlFor="amount">Deposit Amount (SAR)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="50"
              max="50000"
              step="10"
              className="text-lg"
            />
            <p className="text-sm text-gray-500">
              Min: 50 SAR, Max: 50,000 SAR (varies by ATM)
            </p>
          </div>

          {/* ATM Selection */}
          <div className="space-y-2">
            <Label>Select ATM Location</Label>
            <Select value={selectedATM} onValueChange={setSelectedATM}>
              <SelectTrigger>
                <SelectValue placeholder="Choose nearest ATM" />
              </SelectTrigger>
              <SelectContent>
                {atmLocations.map((atm) => (
                  <SelectItem
                    key={atm.id}
                    value={atm.id}
                    disabled={!atm.available}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div>
                        <p className="font-medium">{atm.name}</p>
                        <p className="text-sm text-gray-500">{atm.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#00BFFF]">{atm.distance}</p>
                        <p className={`text-xs ${atm.available ? 'text-green-600' : 'text-red-600'}`}>
                          {atm.available ? 'Available' : 'Offline'}
                        </p>
                      </div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Selected ATM Details */}
          {selectedATMDetails && (
            <div className="bg-green-50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">{selectedATMDetails.name}</h4>
                  <p className="text-sm text-gray-600">{selectedATMDetails.address}</p>
                  <p className="text-sm text-green-600">{selectedATMDetails.distance} away</p>
                  
                  <div className="flex flex-wrap gap-1 mt-2">
                    {selectedATMDetails.features.map((feature, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                  
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openMaps(selectedATMDetails)}
                    className="mt-2 text-xs"
                  >
                    <Navigation className="h-3 w-3 mr-1" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Deposit Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">How it works:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Get a unique deposit code for the selected ATM</li>
              <li>• Visit the ATM within 10 minutes</li>
              <li>• Enter the code and deposit your cash</li>
              <li>• Money is instantly added to your YusrPay wallet</li>
              <li>• No processing fees for cash deposits</li>
            </ul>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleInitiateDeposit}
            disabled={loading || !amount || !selectedATM}
            className="w-full bg-green-500 hover:bg-green-600"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Generating Code...</span>
              </div>
            ) : (
              `Get Deposit Code for ${amount ? `${amount} SAR` : 'Cash'}`
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}