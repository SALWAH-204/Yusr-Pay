import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { X, Send, User as UserIcon, Scan, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Alert, AlertDescription } from './ui/alert'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface TransferModalProps {
  user: User
  onClose: () => void
  onSuccess?: () => void
}

export function TransferModal({ user, onClose, onSuccess }: TransferModalProps) {
  const [amount, setAmount] = useState('')
  const [recipient, setRecipient] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [transferMethod, setTransferMethod] = useState('email')

  const recentContacts = [
    { id: '1', name: 'Ahmad Mohammed', email: 'ahmad.m@email.com', avatar: '👨‍🦱' },
    { id: '2', name: 'Fatima Al-Zahra', email: 'fatima.z@email.com', avatar: '👩‍🧕' },
    { id: '3', name: 'Omar Hassan', email: 'omar.h@email.com', avatar: '👨‍🦲' },
    { id: '4', name: 'Aisha Abdullah', email: 'aisha.a@email.com', avatar: '👩‍🧕' }
  ]

  const handleTransfer = async () => {
    if (!amount || !recipient) {
      setError('Please enter amount and recipient details')
      return
    }

    const transferAmount = parseFloat(amount)
    if (transferAmount <= 0) {
      setError('Please enter a valid amount')
      return
    }

    if (transferAmount < 1) {
      setError('Minimum transfer amount is 1 SAR')
      return
    }

    if (transferAmount > 10000) {
      setError('Maximum transfer amount is 10,000 SAR per transaction')
      return
    }

    setLoading(true)
    setError('')

    try {
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/transfer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            fromUserId: user.id,
            toUserIdentifier: recipient,
            amount: transferAmount,
            currency: 'SAR',
            message: message,
            transferMethod: transferMethod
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
        setError(data.error || 'Transfer failed. Please try again.')
      }
    } catch (error) {
      console.error('Transfer error:', error)
      setError('Network error. Please check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }

  const selectContact = (contact: any) => {
    setRecipient(contact.email)
    setTransferMethod('email')
  }

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className="w-full max-w-md bg-white">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-900 mb-2">Transfer Successful!</h3>
            <p className="text-gray-600 mb-4">
              {amount} SAR has been sent successfully. The recipient will be notified.
            </p>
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
        <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Send className="h-6 w-6" />
              <CardTitle>Send Money</CardTitle>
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
            <Label htmlFor="amount">Amount (SAR)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              max="10000"
              step="1"
              className="text-lg"
            />
            <p className="text-sm text-gray-500">
              Min: 1 SAR, Max: 10,000 SAR per transaction
            </p>
          </div>

          {/* Recipient Selection */}
          <Tabs value={transferMethod} onValueChange={setTransferMethod} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="phone">Phone</TabsTrigger>
              <TabsTrigger value="qr">QR Code</TabsTrigger>
            </TabsList>

            <TabsContent value="email" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Recipient Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter email address"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>
              
              {/* Recent Contacts */}
              <div>
                <Label className="text-sm text-gray-600">Recent Contacts</Label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {recentContacts.map((contact) => (
                    <Button
                      key={contact.id}
                      variant="outline"
                      onClick={() => selectContact(contact)}
                      className="p-3 h-auto flex flex-col items-center space-y-1"
                    >
                      <span className="text-lg">{contact.avatar}</span>
                      <span className="text-xs">{contact.name.split(' ')[0]}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="phone" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="phone">Recipient Phone</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+966 50 123 4567"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                />
              </div>
            </TabsContent>

            <TabsContent value="qr" className="space-y-4">
              <div className="text-center space-y-4">
                <div className="p-8 border-2 border-dashed border-gray-300 rounded-lg">
                  <Scan className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-600">Tap to scan QR code</p>
                </div>
                <Button variant="outline" className="w-full">
                  <Scan className="h-4 w-4 mr-2" />
                  Scan QR Code
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          {/* Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Message (Optional)</Label>
            <Input
              id="message"
              placeholder="Add a note..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={100}
            />
          </div>

          {/* Transfer Summary */}
          {amount && recipient && (
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-900 mb-2">Transfer Summary</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount:</span>
                  <span className="font-medium">{amount} SAR</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Fee:</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">To:</span>
                  <span className="font-medium truncate ml-2">{recipient}</span>
                </div>
                <hr className="my-2" />
                <div className="flex justify-between font-medium">
                  <span>Total:</span>
                  <span>{amount} SAR</span>
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <Button
            onClick={handleTransfer}
            disabled={loading || !amount || !recipient}
            className="w-full bg-blue-500 hover:bg-blue-600"
          >
            {loading ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                <span>Sending...</span>
              </div>
            ) : (
              `Send ${amount ? `${amount} SAR` : 'Money'}`
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}