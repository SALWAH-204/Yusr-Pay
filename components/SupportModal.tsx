import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  MessageCircle, 
  Phone, 
  Mail, 
  Clock, 
  HelpCircle,
  AlertCircle,
  CreditCard,
  Shield,
  Settings
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Textarea } from './ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'

interface SupportModalProps {
  user: User
  onClose: () => void
}

export function SupportModal({ user, onClose }: SupportModalProps) {
  const [activeTab, setActiveTab] = useState('help')
  const [ticketSubject, setTicketSubject] = useState('')
  const [ticketMessage, setTicketMessage] = useState('')
  const [ticketCategory, setTicketCategory] = useState('')
  const [loading, setLoading] = useState(false)

  const faqItems = [
    {
      id: '1',
      question: 'How do I add money to my wallet?',
      answer: 'You can add money through the "Add Money" button using your debit/credit card, bank transfer, or at any Alinma Bank ATM.'
    },
    {
      id: '2',
      question: 'What are the withdrawal limits?',
      answer: 'Daily withdrawal limit is 20,000 SAR. Per transaction limit is 5,000 SAR with a minimum of 10 SAR.'
    },
    {
      id: '3',
      question: 'How secure is YusrPay?',
      answer: 'YusrPay uses bank-level security with 256-bit SSL encryption, two-factor authentication, and is regulated by SAMA.'
    },
    {
      id: '4',
      question: 'Can I use YusrPay outside Saudi Arabia?',
      answer: 'YusrPay is designed for use within Saudi Arabia. International transfers require additional verification.'
    },
    {
      id: '5',
      question: 'How do I report suspicious activity?',
      answer: 'Immediately contact our 24/7 security hotline at +966-11-4001234 or use the "Report Issue" feature in the app.'
    }
  ]

  const contactOptions = [
    {
      icon: Phone,
      title: '24/7 Phone Support',
      detail: '+966-11-4000000',
      description: 'Available in Arabic and English',
      action: 'Call Now'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      detail: 'Average response: 2 minutes',
      description: 'Available 6 AM - 11 PM',
      action: 'Start Chat'
    },
    {
      icon: Mail,
      title: 'Email Support',
      detail: 'support@yusrpay.sa',
      description: 'Response within 24 hours',
      action: 'Send Email'
    }
  ]

  const handleSubmitTicket = async () => {
    if (!ticketSubject || !ticketMessage || !ticketCategory) {
      alert('Please fill in all required fields')
      return
    }

    setLoading(true)

    try {
      // Simulate ticket submission
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert('Support ticket submitted successfully! You will receive a confirmation email shortly.')
      setTicketSubject('')
      setTicketMessage('')
      setTicketCategory('')
    } catch (error) {
      alert('Failed to submit ticket. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HelpCircle className="h-6 w-6" />
              <CardTitle>Support Center</CardTitle>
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
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="help">Help & FAQ</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="ticket">New Ticket</TabsTrigger>
            </TabsList>

            <TabsContent value="help" className="p-6 space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">How can we help you?</h3>
                <p className="text-gray-600">Find answers to common questions</p>
              </div>

              <div className="space-y-3">
                {faqItems.map((item) => (
                  <div key={item.id} className="border rounded-lg p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{item.question}</h4>
                    <p className="text-sm text-gray-600">{item.answer}</p>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-900">Need more help?</h4>
                    <p className="text-sm text-blue-700">
                      Can't find what you're looking for? Contact our support team or create a support ticket.
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="p-6 space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Get in Touch</h3>
                <p className="text-gray-600">Choose your preferred contact method</p>
              </div>

              <div className="space-y-4">
                {contactOptions.map((option, index) => (
                  <Card key={index} className="border-2 hover:border-[#00BFFF] transition-colors cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-[#00BFFF]/10 rounded-full">
                          <option.icon className="h-6 w-6 text-[#00BFFF]" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{option.title}</h4>
                          <p className="text-sm text-gray-600">{option.detail}</p>
                          <p className="text-xs text-gray-500">{option.description}</p>
                        </div>
                        <Button size="sm" className="bg-[#00BFFF] hover:bg-[#0099CC]">
                          {option.action}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-4 w-4 text-gray-600" />
                  <h4 className="font-medium text-gray-900">Support Hours</h4>
                </div>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Phone Support: 24/7</li>
                  <li>• Live Chat: 6:00 AM - 11:00 PM</li>
                  <li>• Email: Responses within 24 hours</li>
                  <li>• Emergency: Always available</li>
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="ticket" className="p-6 space-y-4">
              <div className="text-center mb-6">
                <h3 className="text-lg font-medium text-gray-900 mb-2">Create Support Ticket</h3>
                <p className="text-gray-600">Describe your issue and we'll help you resolve it</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Issue Category</Label>
                  <Select value={ticketCategory} onValueChange={setTicketCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="payment">Payment Issues</SelectItem>
                      <SelectItem value="account">Account Problems</SelectItem>
                      <SelectItem value="technical">Technical Issues</SelectItem>
                      <SelectItem value="security">Security Concerns</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    placeholder="Brief description of your issue"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Detailed Description</Label>
                  <Textarea
                    id="message"
                    placeholder="Please provide as much detail as possible about your issue..."
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    rows={4}
                  />
                </div>

                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="flex items-start space-x-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h4 className="font-medium text-yellow-900">Tips for faster resolution</h4>
                      <ul className="text-sm text-yellow-700 mt-1 space-y-1">
                        <li>• Include transaction IDs if applicable</li>
                        <li>• Describe steps taken before the issue occurred</li>
                        <li>• Mention error messages received</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleSubmitTicket}
                  disabled={loading || !ticketSubject || !ticketMessage || !ticketCategory}
                  className="w-full bg-green-500 hover:bg-green-600"
                >
                  {loading ? (
                    <div className="flex items-center space-x-2">
                      <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
                      <span>Submitting...</span>
                    </div>
                  ) : (
                    'Submit Ticket'
                  )}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}