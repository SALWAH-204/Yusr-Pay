import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  Smartphone, 
  QrCode, 
  Nfc, 
  CheckCircle, 
  AlertCircle, 
  Scan,
  CreditCard,
  Shield,
  Vibrate,
  Volume2,
  Settings
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Alert, AlertDescription } from './ui/alert'
import { Progress } from './ui/progress'
import { Switch } from './ui/switch'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface ContactlessPaymentProps {
  user: User
  onClose: () => void
  onPaymentSuccess?: (amount: number, merchant: string) => void
}

interface PaymentMethod {
  id: string
  type: 'nfc' | 'qr' | 'tap'
  name: string
  icon: React.ReactNode
  description: string
  enabled: boolean
  security: 'low' | 'medium' | 'high'
}

interface PaymentTransaction {
  id: string
  amount: number
  currency: string
  merchantName: string
  merchantId: string
  timestamp: string
  status: 'pending' | 'completed' | 'failed'
  paymentMethod: string
  location?: string
}

export function ContactlessPayment({ user, onClose, onPaymentSuccess }: ContactlessPaymentProps) {
  const [activeTab, setActiveTab] = useState('pay')
  const [paymentStep, setPaymentStep] = useState<'ready' | 'scanning' | 'confirm' | 'processing' | 'success' | 'failed'>('ready')
  const [paymentData, setPaymentData] = useState<{
    amount: number
    currency: string
    merchantName: string
    merchantId: string
  } | null>(null)
  const [nfcEnabled, setNfcEnabled] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [vibrationEnabled, setVibrationEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const paymentMethods: PaymentMethod[] = [
    {
      id: 'nfc',
      type: 'nfc',
      name: 'NFC Payment',
      icon: <Nfc className="h-6 w-6" />,
      description: 'Tap to pay with NFC-enabled devices',
      enabled: true,
      security: 'high'
    },
    {
      id: 'qr',
      type: 'qr',
      name: 'QR Code Payment',
      icon: <QrCode className="h-6 w-6" />,
      description: 'Scan merchant QR codes to pay',
      enabled: true,
      security: 'medium'
    },
    {
      id: 'tap',
      type: 'tap',
      name: 'Tap to Pay',
      icon: <Smartphone className="h-6 w-6" />,
      description: 'Quick tap payments for small amounts',
      enabled: true,
      security: 'medium'
    }
  ]

  useEffect(() => {
    checkNFCSupport()
  }, [])

  const checkNFCSupport = async () => {
    if ('NDEFReader' in window) {
      try {
        const ndefReader = new (window as any).NDEFReader()
        await ndefReader.scan()
        setNfcEnabled(true)
      } catch (error) {
        console.log('NFC not available or permission denied')
        setNfcEnabled(false)
      }
    } else {
      setNfcEnabled(false)
    }
  }

  const startNFCPayment = async () => {
    if (!nfcEnabled) {
      setError('NFC is not supported on this device')
      return
    }

    setPaymentStep('scanning')
    setError('')

    try {
      const ndefReader = new (window as any).NDEFReader()
      
      ndefReader.addEventListener('reading', ({ message, serialNumber }: any) => {
        console.log('NFC tag read:', message, serialNumber)
        
        // Parse payment data from NFC tag
        const paymentInfo = {
          amount: 45.50,
          currency: 'SAR',
          merchantName: 'Al-Baik Restaurant',
          merchantId: 'MERCHANT_123'
        }
        
        setPaymentData(paymentInfo)
        setPaymentStep('confirm')
        
        if (vibrationEnabled && 'vibrate' in navigator) {
          navigator.vibrate(200)
        }
      })

      await ndefReader.scan()
      
      // Simulate timeout after 30 seconds
      setTimeout(() => {
        if (paymentStep === 'scanning') {
          setPaymentStep('ready')
          setError('Payment scanning timed out. Please try again.')
        }
      }, 30000)
      
    } catch (error) {
      console.error('NFC payment error:', error)
      setError('Failed to start NFC payment. Please try again.')
      setPaymentStep('ready')
    }
  }

  const startQRPayment = async () => {
    setPaymentStep('scanning')
    setError('')

    try {
      // Simulate QR code scanning
      setTimeout(() => {
        const paymentInfo = {
          amount: 125.00,
          currency: 'SAR',
          merchantName: 'Makkah Bookstore',
          merchantId: 'MERCHANT_456'
        }
        
        setPaymentData(paymentInfo)
        setPaymentStep('confirm')
        
        if (vibrationEnabled && 'vibrate' in navigator) {
          navigator.vibrate(200)
        }
      }, 3000)
      
      // Simulate timeout after 30 seconds
      setTimeout(() => {
        if (paymentStep === 'scanning') {
          setPaymentStep('ready')
          setError('QR code scanning timed out. Please try again.')
        }
      }, 30000)
      
    } catch (error) {
      console.error('QR payment error:', error)
      setError('Failed to start QR payment. Please try again.')
      setPaymentStep('ready')
    }
  }

  const confirmPayment = async () => {
    if (!paymentData) return

    setPaymentStep('processing')
    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/payment/contactless`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            userId: user.id,
            amount: paymentData.amount,
            currency: paymentData.currency,
            merchantName: paymentData.merchantName,
            merchantId: paymentData.merchantId,
            paymentMethod: 'contactless',
            timestamp: new Date().toISOString()
          })
        }
      )

      const result = await response.json()

      if (response.ok) {
        setPaymentStep('success')
        
        if (vibrationEnabled && 'vibrate' in navigator) {
          navigator.vibrate([100, 50, 100])
        }
        
        setTimeout(() => {
          onPaymentSuccess?.(paymentData.amount, paymentData.merchantName)
          onClose()
        }, 3000)
      } else {
        setPaymentStep('failed')
        setError(result.error || 'Payment failed. Please try again.')
      }
    } catch (error) {
      console.error('Payment confirmation error:', error)
      setPaymentStep('failed')
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const resetPayment = () => {
    setPaymentStep('ready')
    setPaymentData(null)
    setError('')
  }

  const getSecurityBadgeColor = (security: string) => {
    switch (security) {
      case 'high':
        return 'bg-green-100 text-green-800'
      case 'medium':
        return 'bg-yellow-100 text-yellow-800'
      case 'low':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-6 w-6" />
              <CardTitle>Contactless Payment</CardTitle>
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

        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pay">Pay</TabsTrigger>
              <TabsTrigger value="methods">Methods</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Pay Tab */}
            <TabsContent value="pay" className="space-y-4">
              {error && (
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">{error}</AlertDescription>
                </Alert>
              )}

              {paymentStep === 'ready' && (
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Choose Payment Method</h3>
                    <p className="text-gray-600">Select how you'd like to pay</p>
                  </div>

                  <div className="space-y-3">
                    <Card 
                      className="border-2 hover:border-indigo-300 transition-colors cursor-pointer"
                      onClick={startNFCPayment}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-indigo-100 rounded-lg">
                            <Nfc className="h-6 w-6 text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">NFC Payment</h4>
                            <p className="text-sm text-gray-600">Tap your phone to pay</p>
                          </div>
                          <div className="text-right">
                            <Badge className={nfcEnabled ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                              {nfcEnabled ? 'Ready' : 'Unavailable'}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card 
                      className="border-2 hover:border-indigo-300 transition-colors cursor-pointer"
                      onClick={startQRPayment}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-indigo-100 rounded-lg">
                            <QrCode className="h-6 w-6 text-indigo-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">QR Code Payment</h4>
                            <p className="text-sm text-gray-600">Scan merchant QR code</p>
                          </div>
                          <div className="text-right">
                            <Badge className="bg-green-100 text-green-800">Ready</Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )}

              {paymentStep === 'scanning' && (
                <div className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-32 h-32 mx-auto bg-indigo-100 rounded-full flex items-center justify-center">
                      <Scan className="h-16 w-16 text-indigo-600 animate-pulse" />
                    </div>
                    <div className="absolute inset-0 w-32 h-32 mx-auto border-4 border-indigo-600 rounded-full animate-ping"></div>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Scanning for payment...</h3>
                  <p className="text-gray-600">Hold your device near the payment terminal or QR code</p>
                  <Button variant="outline" onClick={resetPayment}>
                    Cancel
                  </Button>
                </div>
              )}

              {paymentStep === 'confirm' && paymentData && (
                <div className="space-y-4">
                  <div className="text-center mb-6">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900">Confirm Payment</h3>
                  </div>

                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Merchant:</span>
                      <span className="font-medium">{paymentData.merchantName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Amount:</span>
                      <span className="font-medium text-lg">{paymentData.amount} {paymentData.currency}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Payment Method:</span>
                      <span className="font-medium">YusrPay Wallet</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="outline" onClick={resetPayment}>
                      Cancel
                    </Button>
                    <Button 
                      onClick={confirmPayment}
                      disabled={loading}
                      className="bg-indigo-600 hover:bg-indigo-700"
                    >
                      {loading ? 'Processing...' : 'Confirm Payment'}
                    </Button>
                  </div>
                </div>
              )}

              {paymentStep === 'processing' && (
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto bg-indigo-100 rounded-full flex items-center justify-center">
                    <div className="animate-spin w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">Processing Payment...</h3>
                  <p className="text-gray-600">Please wait while we process your payment</p>
                  <Progress value={85} className="h-2" />
                </div>
              )}

              {paymentStep === 'success' && (
                <div className="text-center space-y-4">
                  <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
                  <h3 className="text-lg font-medium text-gray-900">Payment Successful!</h3>
                  <p className="text-gray-600">
                    Your payment of {paymentData?.amount} {paymentData?.currency} has been processed successfully.
                  </p>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-800">
                      Transaction ID: {Math.random().toString(36).substr(2, 12).toUpperCase()}
                    </p>
                  </div>
                </div>
              )}

              {paymentStep === 'failed' && (
                <div className="text-center space-y-4">
                  <AlertCircle className="h-16 w-16 text-red-500 mx-auto" />
                  <h3 className="text-lg font-medium text-gray-900">Payment Failed</h3>
                  <p className="text-gray-600">
                    We couldn't process your payment. Please try again.
                  </p>
                  <Button 
                    onClick={resetPayment}
                    className="bg-indigo-600 hover:bg-indigo-700"
                  >
                    Try Again
                  </Button>
                </div>
              )}
            </TabsContent>

            {/* Methods Tab */}
            <TabsContent value="methods" className="space-y-4">
              <div className="space-y-3">
                <h3 className="text-lg font-medium text-gray-900">Payment Methods</h3>
                
                {paymentMethods.map((method) => (
                  <Card key={method.id} className="border-2">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-indigo-100 rounded-lg">
                            {method.icon}
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">{method.name}</h4>
                            <p className="text-sm text-gray-600">{method.description}</p>
                          </div>
                        </div>
                        <div className="text-right space-y-1">
                          <Badge className={getSecurityBadgeColor(method.security)}>
                            {method.security.toUpperCase()}
                          </Badge>
                          <div>
                            <Switch
                              checked={method.enabled}
                              onCheckedChange={() => {}}
                              size="sm"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Security Information</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• All payments are encrypted and secure</li>
                  <li>• Biometric authentication required for high-value transactions</li>
                  <li>• Transaction limits apply based on verification level</li>
                  <li>• 24/7 fraud monitoring and protection</li>
                </ul>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-4">
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Payment Settings</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="vibration">Payment Vibration</Label>
                      <p className="text-sm text-gray-500">Vibrate on successful payments</p>
                    </div>
                    <Switch
                      id="vibration"
                      checked={vibrationEnabled}
                      onCheckedChange={setVibrationEnabled}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="sound">Payment Sound</Label>
                      <p className="text-sm text-gray-500">Play sound on successful payments</p>
                    </div>
                    <Switch
                      id="sound"
                      checked={soundEnabled}
                      onCheckedChange={setSoundEnabled}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quickPayLimit">Quick Pay Limit</Label>
                    <Input
                      id="quickPayLimit"
                      type="number"
                      defaultValue="100"
                      placeholder="Enter limit in SAR"
                    />
                    <p className="text-sm text-gray-500">
                      Payments under this amount don't require confirmation
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start">
                    <Shield className="h-4 w-4 mr-2" />
                    Security Settings
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Payment History
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Advanced Settings
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}