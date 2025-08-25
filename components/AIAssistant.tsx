import React, { useState, useRef, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  Mic, 
  MicOff, 
  Send, 
  Volume2, 
  VolumeX,
  MessageCircle,
  Bot,
  ArrowDown,
  MoreHorizontal,
  Clock
} from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { ScrollArea } from './ui/scroll-area'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'
import mrYusrAvatar from 'figma:asset/92df0405395e63a6335f03364fc7879f4a1e1076.png'

interface AIAssistantProps {
  user: User
  onClose: () => void
}

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
}

export function AIAssistant({ user, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    // Yesterday's messages
    {
      id: '0',
      type: 'assistant',
      content: `السلام عليكم ${user.user_metadata?.name || 'Pilgrim'}! I'm Mr. Yusr, your digital assistant. How can I help you today?`,
      timestamp: new Date(Date.now() - 86400000 * 2) // 2 days ago
    },
    {
      id: '1',
      type: 'user',
      content: 'Can you help me find prayer times for today?',
      timestamp: new Date(Date.now() - 86400000 * 2 + 3600000)
    },
    {
      id: '2',
      type: 'assistant',
      content: 'Of course! Here are today\'s prayer times in Makkah: Fajr: 5:32 AM, Sunrise: 6:48 AM, Dhuhr: 12:18 PM, Asr: 3:42 PM, Maghrib: 5:48 PM, Isha: 7:18 PM. Would you like me to set reminders?',
      timestamp: new Date(Date.now() - 86400000 * 2 + 3900000)
    },
    // Day before yesterday
    {
      id: '3',
      type: 'user',
      content: 'What about nearby restaurants?',
      timestamp: new Date(Date.now() - 86400000 + 1800000)
    },
    {
      id: '4',
      type: 'assistant',
      content: 'I found several halal restaurants near your location in Makkah. Here are the top-rated ones: Al-Baik (fast food), Hyatt Regency Makkah (fine dining), and Makkah Clock Royal Tower (various cuisines). Would you like directions to any of these?',
      timestamp: new Date(Date.now() - 86400000 + 2100000)
    },
    {
      id: '5',
      type: 'user',
      content: 'How do I check my wallet balance?',
      timestamp: new Date(Date.now() - 86400000 + 7200000)
    },
    {
      id: '6',
      type: 'assistant',
      content: 'Your current YusrPay wallet balance is 2,450.75 SAR. You can also check it anytime by looking at your dashboard or saying "check balance". Need help with anything else?',
      timestamp: new Date(Date.now() - 86400000 + 7500000)
    },
    // Today's messages
    {
      id: '7',
      type: 'user',
      content: 'Can you help me send money to my friend?',
      timestamp: new Date(Date.now() - 3600000) // 1 hour ago
    },
    {
      id: '8',
      type: 'assistant',
      content: 'Absolutely! You can send money through the Transfer feature. You\'ll need your friend\'s YusrPay ID, email, or phone number. The transfer is instant and secure. Would you like me to guide you through the process?',
      timestamp: new Date(Date.now() - 3300000)
    },
    {
      id: '9',
      type: 'user',
      content: 'What are the current exchange rates?',
      timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
    },
    {
      id: '10',
      type: 'assistant',
      content: 'Current exchange rates: 1 USD = 3.75 SAR, 1 EUR = 4.12 SAR, 1 GBP = 4.67 SAR. These rates are updated in real-time. Need help with currency conversion?',
      timestamp: new Date(Date.now() - 1700000)
    },
    {
      id: '11',
      type: 'assistant',
      content: `Welcome back! I'm here to help you with your YusrPay needs. You can ask me about your balance, send money, find nearby services, or get guidance for your journey.`,
      timestamp: new Date(Date.now() - 300000) // 5 minutes ago
    }
  ])
  const [inputText, setInputText] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [loading, setLoading] = useState(false)
  const [showScrollToBottom, setShowScrollToBottom] = useState(false)
  const [isAtBottom, setIsAtBottom] = useState(true)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isAtBottom) {
      scrollToBottom()
    }
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    setShowScrollToBottom(false)
    setIsAtBottom(true)
  }

  const handleScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = event.currentTarget
    const distanceFromBottom = scrollHeight - scrollTop - clientHeight
    const nearBottom = distanceFromBottom < 100
    
    setIsAtBottom(nearBottom)
    setShowScrollToBottom(!nearBottom && messages.length > 5)
  }

  const sendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    setLoading(true)

    try {
      // Get the current session token
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/ai/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`
          },
          body: JSON.stringify({
            message: content,
            context: {
              userName: user.user_metadata?.name,
              userType: user.user_metadata?.user_type,
              previousMessages: messages.slice(-5) // Send last 5 messages for context
            }
          })
        }
      )

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: data.response || 'I apologize, but I encountered an issue. Please try again.',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, assistantMessage])
      
      // Speak the response if speech is enabled
      if ('speechSynthesis' in window) {
        speakText(assistantMessage.content)
      }
    } catch (error) {
      console.error('AI chat error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'I apologize, but I\'m having trouble connecting right now. Please try again in a moment.',
        timestamp: new Date()
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setLoading(false)
    }
  }

  const startListening = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognition = new SpeechRecognition()
      
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = 'en-US'

      recognition.onstart = () => {
        setIsListening(true)
      }

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInputText(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognition.start()
    } else {
      alert('Speech recognition is not supported in your browser')
    }
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.8
      utterance.pitch = 1
      utterance.volume = 0.8
      
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      
      speechSynthesis.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel()
      setIsSpeaking(false)
    }
  }

  const quickCommands = [
    'Check my balance',
    'Send money',
    'Find nearby restaurants',
    'Prayer times',
    'Weather in Makkah',
    'Exchange rates'
  ]

  const handleQuickCommand = (command: string) => {
    sendMessage(command)
  }

  const formatMessageTime = (timestamp: Date) => {
    const now = new Date()
    const diffInHours = Math.abs(now.getTime() - timestamp.getTime()) / 36e5
    const diffInDays = Math.floor(diffInHours / 24)
    
    if (diffInDays === 0) {
      return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else if (diffInDays === 1) {
      return 'Yesterday ' + timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    } else {
      return timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' ' + 
             timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  }

  const groupMessagesByDate = (messages: Message[]) => {
    const groups: { [key: string]: Message[] } = {}
    
    messages.forEach(message => {
      const dateKey = message.timestamp.toDateString()
      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(message)
    })
    
    return groups
  }

  const getDateLabel = (dateString: string) => {
    const date = new Date(dateString)
    const today = new Date().toDateString()
    const yesterday = new Date(Date.now() - 86400000).toDateString()
    
    if (dateString === today) {
      return 'Today'
    } else if (dateString === yesterday) {
      return 'Yesterday'
    } else {
      return date.toLocaleDateString([], { 
        weekday: 'long', 
        month: 'long', 
        day: 'numeric' 
      })
    }
  }

  const messageGroups = groupMessagesByDate(messages)

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
      <Card className="w-full max-w-md h-[85vh] bg-white rounded-t-3xl shadow-2xl flex flex-col">
        <CardHeader className="bg-gradient-to-r from-[#00BFFF] to-[#008080] text-white rounded-t-3xl relative flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Avatar className="h-10 w-10 border-2 border-white">
                <AvatarImage src={mrYusrAvatar} alt="Mr. Yusr" />
                <AvatarFallback className="bg-white text-[#00BFFF]">MY</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">Mr. Yusr</CardTitle>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-sm text-white/80">AI Assistant - Online</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={isSpeaking ? stopSpeaking : () => {}}
                className="text-white hover:bg-white/10"
              >
                {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col p-0 relative overflow-hidden">
          {/* Messages with Enhanced Scrolling - Fixed ref issue */}
          <div className="flex-1 relative">
            <ScrollArea 
              className="absolute inset-0 px-4"
              onScrollCapture={handleScroll}
            >
              <div className="space-y-4 py-4">
                {Object.entries(messageGroups).map(([dateString, dayMessages]) => (
                  <div key={dateString}>
                    {/* Date Separator */}
                    <div className="flex justify-center my-6">
                      <div className="bg-gray-200 px-4 py-2 rounded-full text-xs text-gray-600 font-medium shadow-sm">
                        <Clock className="inline h-3 w-3 mr-1" />
                        {getDateLabel(dateString)}
                      </div>
                    </div>
                    
                    {/* Messages for this date */}
                    {dayMessages.map((message, index) => (
                      <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className="flex items-end space-x-2 max-w-[85%]">
                          {message.type === 'assistant' && (
                            <Avatar className="h-6 w-6 mb-1 flex-shrink-0">
                              <AvatarImage src={mrYusrAvatar} alt="Mr. Yusr" />
                              <AvatarFallback className="bg-[#00BFFF] text-white text-xs">MY</AvatarFallback>
                            </Avatar>
                          )}
                          
                          <div
                            className={`p-3 rounded-2xl relative ${
                              message.type === 'user'
                                ? 'bg-[#00BFFF] text-white rounded-br-sm'
                                : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                            }`}
                          >
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            <p className={`text-xs mt-2 ${
                              message.type === 'user' ? 'text-white/70' : 'text-gray-500'
                            }`}>
                              {formatMessageTime(message.timestamp)}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
                
                {loading && (
                  <div className="flex justify-start">
                    <div className="flex items-end space-x-2">
                      <Avatar className="h-6 w-6 mb-1">
                        <AvatarImage src={mrYusrAvatar} alt="Mr. Yusr" />
                        <AvatarFallback className="bg-[#00BFFF] text-white text-xs">MY</AvatarFallback>
                      </Avatar>
                      <div className="bg-gray-100 p-3 rounded-2xl rounded-bl-sm">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </div>

          {/* Enhanced Scroll to bottom button */}
          {showScrollToBottom && (
            <Button
              size="icon"
              onClick={scrollToBottom}
              className="absolute bottom-36 right-4 h-10 w-10 rounded-full bg-[#00BFFF] hover:bg-[#0099CC] shadow-lg z-10 transition-all hover:scale-110"
            >
              <ArrowDown className="h-4 w-4" />
            </Button>
          )}

          {/* Enhanced Quick Commands */}
          <div className="px-4 py-3 border-t bg-gray-50 flex-shrink-0">
            <p className="text-sm text-gray-600 mb-2">Quick commands:</p>
            <div className="flex flex-wrap gap-2">
              {quickCommands.map((command) => (
                <Button
                  key={command}
                  variant="outline"
                  size="sm"
                  onClick={() => handleQuickCommand(command)}
                  className="text-xs hover:bg-[#00BFFF]/10 hover:border-[#00BFFF] transition-colors"
                >
                  {command}
                </Button>
              ))}
            </div>
          </div>

          {/* Enhanced Input */}
          <div className="p-4 border-t bg-white flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="flex-1 relative">
                <Input
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask me anything..."
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputText)}
                  className="pr-12 rounded-full border-[#E0E0E0] focus:border-[#00BFFF] bg-gray-50"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={isListening ? () => {} : startListening}
                  className={`absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 rounded-full ${
                    isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>
              
              <Button
                onClick={() => sendMessage(inputText)}
                disabled={!inputText.trim() || loading}
                className="h-10 w-10 rounded-full bg-[#00BFFF] hover:bg-[#0099CC] p-0 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}