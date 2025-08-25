import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { X, CreditCard, MapPin, AlertCircle, CheckCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Alert, AlertDescription } from './ui/alert'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface WithdrawModalProps {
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
}

export function WithdrawModal({ user, onClose, onSuccess }: WithdrawModalProps) {
  const [amount, setAmount] = useState('')
  const [selectedATM, setSelectedATM] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [atmLocations] = useState<ATMLocation[]>([
    {
      id: 'atm1',
      name: 'Alinma Bank - Masjid Al-Haram Branch',
      address: 'King Abdul Aziz Rd, Mecca',
      distance: '0.5 km',
      available: true
    },
    {
      id: 'atm2',
      name: 'Alinma Bank - Al-Aziziyah District',
      address: 'Al-Aziziyah, Mecca',
      distance: '1.2 km',
      available: true
    },
    {
      id: 'atm3',
      name: 'Alinma Bank - King Abdullah Road',
      address: 'King Abdullah Rd, Mecca',
      distance: '2.1 km',
      available: false
    },
    {
      id: 'atm4',
      name: 'Alinma Bank - Madinah Central',
      address: 'Prince Abdul Majeed St, Madinah',
      distance: '0.8 km',
      available: true
    }
  ])

  const handleWithdraw = async () => {
    if (!amount || !selectedATM) {
      setError('Please enter amount and select an ATM location')
      return
    }

    const withdrawAmount = parseFloat(amount)
    if (withdrawAmount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    if (withdrawAmount < 10) {
      setError('Minimum withdrawal amount is 10 SAR')
      return
    }

    if (withdrawAmount > 5000) {
      setError('Maximum withdrawal amount is 5000 SAR per transaction')
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/withdraw`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            userId: user.id,
            amount: withdrawAmount,
            atmId: selectedATM,
            currency: 'SAR'
          })
        }
      )

      const data = await response.json()

      if (response.ok) {
        setSuccess(true)
        setTimeout(() => {
          onSuccess?.()
          onClose()
        }, 2000)
      } else {
        setError(data.error || 'Withdrawal failed. Please try again.')
      }
    } catch (error) {
      console.error('Withdrawal error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectedATMDetails = atmLocations.find(atm => atm.id === selectedATM)

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Withdrawal Authorized!</h3>
            <p className="text-gray-600 mb-4">
              Your withdrawal code has been sent to your phone. Use it at the selected ATM within 10 minutes.
            </p>
            <div className="bg-gray-50 p-4 rounded-lg mb-4">
              <p className="text-sm text-gray-600">Withdrawal Code:</p>
              <p className="text-2xl font-mono font-bold text-[#00BFFF]">
                {Math.random().toString().slice(2, 8)}
              </p>
            </div>
            <Button
              onClick={onClose}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC]"
            >
              Done
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CreditCard className="h-6 w-6" />
              <CardTitle>Withdraw Money</CardTitle>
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
            <Label htmlFor="amount">Withdrawal Amount (SAR)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="10"
              max="5000"
              step="10"
              className="text-lg"
            />
            <p className="text-sm text-gray-500">
              Min: 10 SAR, Max: 5,000 SAR per transaction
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
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-[#00BFFF] mt-0.5" />
                <div>
                  <h4 className="font-medium text-gray-900">{selectedATMDetails.name}</h4>
                  <p className="text-sm text-gray-600">{selectedATMDetails.address}</p>
                  <p className="text-sm text-[#00BFFF]">{selectedATMDetails.distance} away</p>
                </div>
              </div>
            </div>
          )}

          {/* Withdrawal Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Important Information:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• A withdrawal code will be sent to your registered phone</li>
              <li>• Use the code at the selected ATM within 10 minutes</li>
              <li>• Processing fee: 2 SAR per transaction</li>
              <li>• Daily withdrawal limit: 20,000 SAR</li>
            </ul>
          </div>

          {/* Submit Button */}
          <Button
            onClick={handleWithdraw}
            disabled={loading || !amount || !selectedATM}
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Processing...</span>
              </div>
            ) : (
              `Withdraw ${amount ? `${amount} SAR` : 'Money'}`
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}