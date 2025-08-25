import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  CreditCard, 
  Smartphone, 
  Banknote, 
  QrCode,
  User as UserIcon,
  Shield,
  CheckCircle
} from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Badge } from './ui/badge'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface PaymentModalProps {
  type: 'add-money' | 'withdraw' | 'transfer'
  onClose: () => void
  onSuccess: () => void
  user: User
}

export function PaymentModal({ type, onClose, onSuccess, user }: PaymentModalProps) {
  const [step, setStep] = useState(1)
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState('SAR')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [recipient, setRecipient] = useState('')
  const [pin, setPin] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const paymentMethods = [
    { id: 'apple-pay', name: 'Apple Pay', icon: '🍎', description: 'Quick and secure' },
    { id: 'mada', name: 'Mada', icon: '💳', description: 'Saudi payment network' },
    { id: 'visa', name: 'Visa', icon: '💳', description: 'International card' },
    { id: 'mastercard', name: 'Mastercard', icon: '💳', description: 'Global acceptance' },
    { id: 'bank-transfer', name: 'Bank Transfer', icon: '🏦', description: 'Direct transfer' }
  ]

  const supportedCurrencies = [
    { code: 'SAR', name: 'Saudi Riyal', rate: 1.0 },
    { code: 'USD', name: 'US Dollar', rate: 3.75 },
    { code: 'EUR', name: 'Euro', rate: 4.08 },
    { code: 'GBP', name: 'British Pound', rate: 4.67 },
    { code: 'PKR', name: 'Pakistani Rupee', rate: 0.013 },
    { code: 'INR', name: 'Indian Rupee', rate: 0.045 },
    { code: 'IDR', name: 'Indonesian Rupiah', rate: 0.00025 },
    { code: 'NGN', name: 'Nigerian Naira', rate: 0.0024 },
    { code: 'TRY', name: 'Turkish Lira', rate: 0.11 }
  ]

  const getModalTitle = () => {
    switch (type) {
      case 'add-money': return 'Add Money to Wallet'
      case 'withdraw': return 'Withdraw Money'
      case 'transfer': return 'Send Money'
      default: return 'Payment'
    }
  }

  const handleAddMoney = async () => {
    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/add-money`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            amount: parseFloat(amount),
            currency,
            paymentMethod
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Transaction failed')
        return
      }

      setSuccess(true)
      setTimeout(() => {
        onSuccess()
        onClose()
      }, 2000)
    } catch (error) {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const convertAmount = (amount: number, fromCurrency: string): number => {
    const currencyData = supportedCurrencies.find(c => c.code === fromCurrency)
    return amount * (currencyData?.rate || 1)
  }

  const renderStepContent = () => {
    if (success) {
      return (
        <div className="text-center py-8">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-green-600 mb-2">Success!</h3>
          <p className="text-gray-600">
            {type === 'add-money' && 'Money added to your wallet successfully'}
            {type === 'withdraw' && 'Withdrawal processed successfully'}
            {type === 'transfer' && 'Money sent successfully'}
          </p>
        </div>
      )
    }

    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="amount" className="text-[#001F3F]">Amount</Label>
              <div className="relative">
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pr-20 text-2xl font-light rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                />
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger className="absolute right-1 top-1/2 transform -translate-y-1/2 w-16 border-none">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {supportedCurrencies.map((curr) => (
                      <SelectItem key={curr.code} value={curr.code}>
                        {curr.code}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              {currency !== 'SAR' && amount && (
                <p className="text-sm text-gray-500 mt-2">
                  ≈ {convertAmount(parseFloat(amount), currency).toFixed(2)} SAR
                </p>
              )}
            </div>

            {type === 'transfer' && (
              <div>
                <Label htmlFor="recipient" className="text-[#001F3F]">Send To</Label>
                <Tabs defaultValue="qr" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="qr">QR Code</TabsTrigger>
                    <TabsTrigger value="phone">Phone</TabsTrigger>
                    <TabsTrigger value="username">YusrPay ID</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="qr" className="mt-4">
                    <Button
                      variant="outline"
                      className="w-full p-6 border-dashed border-2 hover:bg-gray-50"
                    >
                      <QrCode className="h-8 w-8 text-gray-400 mb-2" />
                      <span>Scan QR Code</span>
                    </Button>
                  </TabsContent>
                  
                  <TabsContent value="phone" className="mt-4">
                    <Input
                      placeholder="+966 XX XXX XXXX"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                    />
                  </TabsContent>
                  
                  <TabsContent value="username" className="mt-4">
                    <Input
                      placeholder="YPXXXXXXXX"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                      className="rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                    />
                  </TabsContent>
                </Tabs>
              </div>
            )}

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={() => setStep(2)}
              disabled={!amount || (type === 'transfer' && !recipient)}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-3 rounded-xl"
            >
              Continue
            </Button>
          </div>
        )

      case 2:
        if (type === 'add-money') {
          return (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-[#001F3F]">Choose Payment Method</h3>
              
              <div className="space-y-3">
                {paymentMethods.map((method) => (
                  <Card
                    key={method.id}
                    className={`cursor-pointer transition-all ${
                      paymentMethod === method.id 
                        ? 'ring-2 ring-[#00BFFF] bg-blue-50' 
                        : 'hover:bg-gray-50'
                    }`}
                    onClick={() => setPaymentMethod(method.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{method.icon}</span>
                        <div>
                          <h4 className="font-medium">{method.name}</h4>
                          <p className="text-sm text-gray-500">{method.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Button
                onClick={() => setStep(3)}
                disabled={!paymentMethod}
                className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-3 rounded-xl"
              >
                Continue
              </Button>
            </div>
          )
        }
        
        // For withdraw and transfer, go directly to PIN verification
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Shield className="h-12 w-12 text-[#00BFFF] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#001F3F]">Enter Your PIN</h3>
              <p className="text-gray-600">Please enter your 4-digit PIN to confirm</p>
            </div>

            <div>
              <Input
                type="password"
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={4}
                className="text-center text-2xl tracking-widest rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleAddMoney}
              disabled={pin.length !== 4 || loading}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-3 rounded-xl"
            >
              {loading ? 'Processing...' : 'Confirm Transaction'}
            </Button>
          </div>
        )

      case 3:
        // PIN verification for add money
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Shield className="h-12 w-12 text-[#00BFFF] mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-[#001F3F]">Confirm Payment</h3>
              <p className="text-gray-600">Please enter your PIN to confirm</p>
            </div>

            {/* Transaction Summary */}
            <Card className="bg-gray-50">
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">{amount} {currency}</span>
                </div>
                {currency !== 'SAR' && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">In SAR:</span>
                    <span className="font-medium">{convertAmount(parseFloat(amount), currency).toFixed(2)} SAR</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Method:</span>
                  <span className="font-medium">
                    {paymentMethods.find(m => m.id === paymentMethod)?.name}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div>
              <Input
                type="password"
                placeholder="••••"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                maxLength={4}
                className="text-center text-2xl tracking-widest rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
              />
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                {error}
              </div>
            )}

            <Button
              onClick={handleAddMoney}
              disabled={pin.length !== 4 || loading}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-3 rounded-xl"
            >
              {loading ? 'Processing...' : 'Confirm Payment'}
            </Button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white rounded-3xl shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-between mb-4">
            <div></div>
            <CardTitle className="text-xl text-[#001F3F]">{getModalTitle()}</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          {/* Progress Indicator */}
          {!success && (
            <div className="flex justify-center space-x-2 mb-4">
              {[1, 2, 3].slice(0, type === 'add-money' ? 3 : 2).map((s) => (
                <div
                  key={s}
                  className={`w-2 h-2 rounded-full ${
                    s === step ? 'bg-[#00BFFF]' : s < step ? 'bg-[#00BFFF]/50' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          )}
        </CardHeader>

        <CardContent>
          {renderStepContent()}
        </CardContent>
      </Card>
    </div>
  )
}