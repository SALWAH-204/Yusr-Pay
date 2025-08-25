import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { X, Download, Share, Copy, Check, QrCode } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

interface QRCodeModalProps {
  user: User
  onClose: () => void
}

export function QRCodeModal({ user, onClose }: QRCodeModalProps) {
  const [qrCodeData, setQrCodeData] = useState<string>('')
  const [copied, setCopied] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    generateQRCode()
  }, [user])

  const generateQRCode = () => {
    // Generate unique user payment ID
    const userId = user.id
    const userEmail = user.email
    const userName = user.user_metadata?.name || 'Pilgrim'
    
    // Create payment data object
    const paymentData = {
      type: 'yusrpay_user',
      userId: userId,
      email: userEmail,
      name: userName,
      timestamp: Date.now(),
      walletId: `YP${userId.slice(-8).toUpperCase()}`
    }
    
    const qrData = JSON.stringify(paymentData)
    setQrCodeData(qrData)
    setLoading(false)
  }

  const generateQRCodeSVG = (data: string, size: number = 200) => {
    // Simple QR code pattern - in real app, use a proper QR library
    const cellSize = size / 25
    const pattern = [
      [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
      [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
      [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
      [0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0],
      [1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1],
      [0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0],
      [1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1],
      [0,1,0,1,0,1,0,0,0,1,0,1,0,0,0,1,0,1,0,1,0],
      [1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,0,1],
      [0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0],
      [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
      [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,0,1,0,1,0,0,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
      [1,0,0,0,0,0,1,0,0,1,0,1,0,0,1,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1]
    ]

    return (
      <svg width={size} height={size} className="border-2 border-gray-200 rounded-lg">
        <rect width={size} height={size} fill="white" />
        {pattern.map((row, i) =>
          row.map((cell, j) => (
            <rect
              key={`${i}-${j}`}
              x={j * cellSize}
              y={i * cellSize}
              width={cellSize}
              height={cellSize}
              fill={cell ? '#001F3F' : 'white'}
            />
          ))
        )}
      </svg>
    )
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(qrCodeData)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const shareQRCode = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'YusrPay - My Payment QR Code',
          text: 'Scan this QR code to send me money via YusrPay',
          url: window.location.href
        })
      } catch (error) {
        console.error('Failed to share:', error)
      }
    } else {
      copyToClipboard()
    }
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-md mx-4 bg-white">
          <CardContent className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-[#00BFFF] border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>Generating your QR code...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="bg-gradient-to-r from-[#00BFFF] to-[#008080] text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <QrCode className="h-6 w-6" />
              <CardTitle>My QR Code</CardTitle>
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
          {/* QR Code Display */}
          <div className="flex justify-center">
            <div className="bg-white p-4 rounded-xl shadow-lg">
              {generateQRCodeSVG(qrCodeData, 200)}
            </div>
          </div>

          {/* User Info */}
          <div className="text-center space-y-2">
            <h3 className="text-lg font-medium text-gray-900">
              {user.user_metadata?.name || 'Pilgrim'}
            </h3>
            <div className="flex justify-center space-x-2">
              <Badge variant="outline" className="bg-[#00BFFF]/10 text-[#00BFFF] border-[#00BFFF]">
                YP{user.id.slice(-8).toUpperCase()}
              </Badge>
              <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                Active
              </Badge>
            </div>
            <p className="text-sm text-gray-600">
              Scan this code to send money to my YusrPay wallet
            </p>
          </div>

          {/* Actions */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={copyToClipboard}
              variant="outline"
              className="flex items-center space-x-2"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Copied!' : 'Copy Data'}</span>
            </Button>
            
            <Button
              onClick={shareQRCode}
              className="flex items-center space-x-2 bg-[#00BFFF] hover:bg-[#0099CC]"
            >
              <Share className="h-4 w-4" />
              <span>Share</span>
            </Button>
          </div>

          {/* Instructions */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">How to use:</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Show this QR code to receive payments</li>
              <li>• Others can scan it with their YusrPay app</li>
              <li>• Payments will appear instantly in your wallet</li>
              <li>• Keep your QR code private and secure</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}