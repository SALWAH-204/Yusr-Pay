import React, { useState } from 'react'
import { QrCode, Link, Copy, Download, Printer, Share2, Mail, FileText, BarChart3, Users, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Textarea } from '../ui/textarea'
import { BusinessSettings, QRCodeData, PaymentLinkData } from './types'
import { copyToClipboard, generateQRCodeSVG, generatePaymentLink, validateQRInput, validateLinkInput } from './utils'

interface ToolsPanelProps {
  user: any
  businessSettings: BusinessSettings
}

export function ToolsPanel({ user, businessSettings }: ToolsPanelProps) {
  const [qrAmount, setQrAmount] = useState('')
  const [qrDescription, setQrDescription] = useState('')
  const [generatedQR, setGeneratedQR] = useState('')
  
  const [linkAmount, setLinkAmount] = useState('')
  const [linkDescription, setLinkDescription] = useState('')
  const [generatedLink, setGeneratedLink] = useState('')

  const handleGenerateQRCode = () => {
    if (!validateQRInput(qrAmount, qrDescription)) return
    
    const qrData: QRCodeData = {
      type: 'payment_request',
      businessId: user.id,
      businessName: businessSettings.businessName,
      amount: parseFloat(qrAmount),
      currency: businessSettings.currency,
      description: qrDescription,
      timestamp: Date.now()
    }
    
    setGeneratedQR(JSON.stringify(qrData))
  }

  const handleGeneratePaymentLink = () => {
    if (!validateLinkInput(linkAmount, linkDescription)) return
    
    const linkData: PaymentLinkData = {
      businessId: user.id,
      amount: parseFloat(linkAmount),
      description: linkDescription,
      timestamp: Date.now()
    }
    
    const paymentUrl = generatePaymentLink(window.location.origin, linkData)
    setGeneratedLink(paymentUrl)
  }

  const renderQRCodeSVG = (data: string, size: number = 150) => {
    const svgData = generateQRCodeSVG(data, size)
    
    return (
      <svg width={svgData.width} height={svgData.height} className="border-2 border-gray-200 rounded-lg">
        <rect width={svgData.width} height={svgData.height} fill="white" />
        {svgData.pattern.map((row, i) =>
          row.map((cell, j) => (
            <rect
              key={`${i}-${j}`}
              x={j * (svgData.width / 25)}
              y={i * (svgData.height / 25)}
              width={svgData.width / 25}
              height={svgData.height / 25}
              fill={cell ? '#001F3F' : 'white'}
            />
          ))
        )}
      </svg>
    )
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Generate QR Code with High Contrast */}
        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <QrCode className="h-6 w-6 text-[#00BFFF]" />
              <span>Generate QR Code</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="font-bold text-[#1A1A1A]">Amount (SAR)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={qrAmount}
                onChange={(e) => setQrAmount(e.target.value)}
                className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-bold text-[#1A1A1A]">Description</Label>
              <Textarea
                placeholder="Payment description..."
                value={qrDescription}
                onChange={(e) => setQrDescription(e.target.value)}
                className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
              />
            </div>

            <Button 
              onClick={handleGenerateQRCode}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] font-bold"
              disabled={!validateQRInput(qrAmount, qrDescription)}
            >
              Generate QR Code
            </Button>

            {generatedQR && (
              <div className="space-y-4 mt-4 p-4 bg-gray-100 rounded-lg">
                <div className="flex justify-center">
                  {renderQRCodeSVG(generatedQR, 150)}
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generatedQR)}
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Copy className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Download className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Download
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Printer className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Print
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Payment Link with High Contrast */}
        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <Link className="h-6 w-6 text-[#00BFFF]" />
              <span>Payment Link</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="font-bold text-[#1A1A1A]">Amount (SAR)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={linkAmount}
                onChange={(e) => setLinkAmount(e.target.value)}
                className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
              />
            </div>
            
            <div className="space-y-2">
              <Label className="font-bold text-[#1A1A1A]">Description</Label>
              <Textarea
                placeholder="Payment description..."
                value={linkDescription}
                onChange={(e) => setLinkDescription(e.target.value)}
                className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
              />
            </div>

            <Button 
              onClick={handleGeneratePaymentLink}
              className="w-full bg-purple-600 hover:bg-purple-700 font-bold"
              disabled={!validateLinkInput(linkAmount, linkDescription)}
            >
              Generate Payment Link
            </Button>

            {generatedLink && (
              <div className="space-y-4 mt-4 p-4 bg-gray-100 rounded-lg">
                <div className="space-y-2">
                  <Label className="font-bold text-[#1A1A1A]">Generated Payment Link:</Label>
                  <div className="p-3 bg-white rounded-lg text-sm break-all font-medium text-[#1A1A1A] border border-gray-300">
                    {generatedLink}
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(generatedLink)}
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Copy className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Copy Link
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Share2 className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Share
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-200 font-bold"
                  >
                    <Mail className="h-4 w-4 mr-2 text-[#00BFFF]" />
                    Email
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Enhanced Reports Panel with High Contrast */}
      <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
            <FileText className="h-6 w-6 text-[#00BFFF]" />
            <span>Reports</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <Download className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Daily Report</span>
              <span className="text-sm text-[#555555] font-medium">Last 24 hours</span>
            </Button>
            
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <FileText className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Weekly Report</span>
              <span className="text-sm text-[#555555] font-medium">Last 7 days</span>
            </Button>
            
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <BarChart3 className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Monthly Report</span>
              <span className="text-sm text-[#555555] font-medium">Last 30 days</span>
            </Button>
            
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <FileText className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Transaction Report</span>
              <span className="text-sm text-[#555555] font-medium">All transactions</span>
            </Button>
            
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <Users className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Customer Report</span>
              <span className="text-sm text-[#555555] font-medium">Customer analytics</span>
            </Button>
            
            <Button
              variant="outline"
              className="flex flex-col items-center space-y-3 p-6 h-auto border-gray-300 text-[#1A1A1A] hover:bg-gray-100 shadow-lg font-bold"
            >
              <TrendingUp className="h-8 w-8 text-[#00BFFF]" />
              <span className="text-base">Financial Report</span>
              <span className="text-sm text-[#555555] font-medium">Revenue & profit</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}