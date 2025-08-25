import React, { useState } from 'react'
import { User } from '@supabase/supabase-js'
import { Eye, EyeOff, Building, UserCheck, FileText, CheckCircle, KeyRound, Mail } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { supabase } from '../utils/supabase/client'
import { projectId, publicAnonKey } from '../utils/supabase/info'
import { OnboardingFlow } from './OnboardingFlow'
import { PasswordRecovery } from './PasswordRecovery'

interface AuthenticationScreenProps {
  onAuthSuccess: (user: User) => void
}

type ViewMode = 'login' | 'register' | 'forgot-password' | 'forgot-email'

export function AuthenticationScreen({ onAuthSuccess }: AuthenticationScreenProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('login')
  const [userType, setUserType] = useState<'pilgrim' | 'business'>('pilgrim')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [visaLookupResult, setVisaLookupResult] = useState<string | null>(null)
  const [lookupLoading, setLookupLoading] = useState(false)

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    visaNumber: '',
    password: ''
  })

  const handleLoginInputChange = (field: string, value: string) => {
    setLoginData(prev => ({ ...prev, [field]: value }))
    clearMessages()
    if (field === 'visaNumber') {
      setVisaLookupResult(null)
    }
  }

  const clearMessages = () => {
    if (error) setError('')
    if (success) setSuccess('')
  }

  const checkNetworkConnection = (): boolean => {
    return navigator.onLine
  }

  const handleVisaLookup = async () => {
    if (!loginData.visaNumber.trim()) {
      setError('Please enter a visa number to check')
      return
    }

    const visaRegex = /^\d{10,12}$/
    if (!visaRegex.test(loginData.visaNumber.replace(/\s/g, ''))) {
      setError('Please enter a valid visa number (10-12 digits)')
      return
    }

    if (!checkNetworkConnection()) {
      setError('Check your internet connection')
      return
    }

    setLookupLoading(true)
    setError('')
    setVisaLookupResult(null)

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/lookup-visa`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          visaNumber: loginData.visaNumber.replace(/\s/g, '')
        })
      })

      const result = await response.json()

      if (response.ok) {
        if (result.exists) {
          setVisaLookupResult(`✅ Account found! Associated with ${result.maskedEmail}`)
        } else {
          setVisaLookupResult('❌ No account found with this visa number. You may need to register first.')
        }
      } else {
        setError(result.error || 'Lookup failed')
      }
    } catch (err) {
      console.error('❌ Visa lookup error:', err)
      setError('Failed to check visa number. Please try again.')
    } finally {
      setLookupLoading(false)
    }
  }

  const handleLogin = async () => {
    if (!checkNetworkConnection()) {
      setError('Check your internet connection')
      return
    }

    // Validate login inputs
    if (userType === 'pilgrim') {
      if (!loginData.visaNumber.trim()) {
        setError('Please enter your visa number')
        return
      }
    } else {
      if (!loginData.email.trim()) {
        setError('Please enter your email address or phone number')
        return
      }
      
      // Check if it's an email or phone number
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      const phoneRegex = /^(\+966|966|0)?[1-9]\d{8,14}$/
      
      if (!emailRegex.test(loginData.email) && !phoneRegex.test(loginData.email.replace(/\s/g, ''))) {
        setError('Please enter a valid email address or phone number')
        return
      }
    }

    if (!loginData.password) {
      setError('Please enter your password')
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      if (userType === 'pilgrim' && loginData.visaNumber) {
        const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/login-visa`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`
          },
          body: JSON.stringify({
            visaNumber: loginData.visaNumber.replace(/\s/g, ''),
            password: loginData.password
          })
        })

        const result = await response.json()

        if (response.ok && result.email) {
          const { data, error } = await supabase.auth.signInWithPassword({
            email: result.email,
            password: loginData.password,
          })

          if (error) {
            if (error.message.includes('Invalid login credentials')) {
              setError('Invalid visa number or password. Please check your credentials and try again.')
            } else {
              setError(error.message)
            }
          } else if (data.user) {
            setSuccess('Login successful! Redirecting...')
            setTimeout(() => onAuthSuccess(data.user), 1000)
          }
        } else {
          setError(result.error || 'Invalid visa number or password')
        }
      } else {
        // Check if input is email or phone number
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        const isEmail = emailRegex.test(loginData.email)
        
        if (isEmail) {
          // Direct email login
          const { data, error } = await supabase.auth.signInWithPassword({
            email: loginData.email,
            password: loginData.password,
          })

          if (error) {
            if (error.message.includes('Invalid login credentials')) {
              setError('Invalid email or password. Please check your credentials and try again.')
            } else {
              setError(error.message)
            }
          } else if (data.user) {
            setSuccess('Login successful! Redirecting...')
            setTimeout(() => onAuthSuccess(data.user), 1000)
          }
        } else {
          // Phone number login - need to get email first
          const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/login-phone`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${publicAnonKey}`
            },
            body: JSON.stringify({
              phone: loginData.email.replace(/\s/g, ''),
              password: loginData.password
            })
          })

          const result = await response.json()

          if (response.ok && result.email) {
            const { data, error } = await supabase.auth.signInWithPassword({
              email: result.email,
              password: loginData.password,
            })

            if (error) {
              if (error.message.includes('Invalid login credentials')) {
                setError('Invalid phone number or password. Please check your credentials and try again.')
              } else {
                setError(error.message)
              }
            } else if (data.user) {
              setSuccess('Login successful! Redirecting...')
              setTimeout(() => onAuthSuccess(data.user), 1000)
            }
          } else {
            setError(result.error || 'Invalid phone number or password')
          }
        }
      }
    } catch (err) {
      console.error('❌ Login error:', err)
      if (!checkNetworkConnection()) {
        setError('Check your internet connection')
      } else {
        setError('Login failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  const renderHeader = () => (
    <div className="p-6">
      <div className="text-center">
        <h1 className="text-3xl text-white font-bold mb-2">YusrPay</h1>
        <p className="text-white/70 font-bold">Your digital companion for Hajj & Umrah</p>
      </div>
    </div>
  )

  const renderMessages = () => (
    <>
      {success && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center gap-2 mb-4">
          <CheckCircle className="h-4 w-4" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 mb-4">
          {error}
        </div>
      )}
    </>
  )

  if (viewMode === 'register') {
    return (
      <OnboardingFlow 
        onRegistrationSuccess={() => {
          setViewMode('login')
          setSuccess('Account created successfully. Please log in.')
        }}
        onBackToLogin={() => setViewMode('login')}
      />
    )
  }

  if (viewMode === 'forgot-password') {
    return (
      <PasswordRecovery 
        recoveryType="password"
        onBackToLogin={() => setViewMode('login')}
        onRecoverySuccess={(message) => {
          setViewMode('login')
          setSuccess(message)
        }}
      />
    )
  }

  if (viewMode === 'forgot-email') {
    return (
      <PasswordRecovery 
        recoveryType="email"
        onBackToLogin={() => setViewMode('login')}
        onRecoverySuccess={(message) => {
          setViewMode('login')
          setSuccess(message)
        }}
      />
    )
  }

  // Default login view
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366] flex flex-col">
      {renderHeader()}
      <div className="flex-1 px-6 pb-6 flex items-center justify-center">
        <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl border-none">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-2xl text-[#001F3F] font-bold">Welcome Back</CardTitle>
            <CardDescription>Sign in to your YusrPay account</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <Tabs value={userType} onValueChange={(value) => setUserType(value as 'pilgrim' | 'business')}>
              <TabsList className="grid w-full grid-cols-2 bg-[#E0E0E0]">
                <TabsTrigger value="pilgrim" className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  Pilgrim
                </TabsTrigger>
                <TabsTrigger value="business" className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Business
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {renderMessages()}

            <div className="space-y-4">
              {userType === 'pilgrim' ? (
                <div>
                  <Label className="text-[#001F3F] font-bold">Visa Number</Label>
                  <div className="space-y-2">
                    <div className="relative">
                      <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        type="text"
                        placeholder="Enter your visa number (10-12 digits)"
                        value={loginData.visaNumber}
                        onChange={(e) => handleLoginInputChange('visaNumber', e.target.value.replace(/\D/g, ''))}
                        className="pl-10 pr-20 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                        maxLength={12}
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={handleVisaLookup}
                        disabled={lookupLoading || !loginData.visaNumber.trim()}
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 px-3 text-xs text-[#00BFFF] hover:text-[#0099CC]"
                      >
                        {lookupLoading ? '...' : 'Check'}
                      </Button>
                    </div>
                    {visaLookupResult && (
                      <div className={`p-2 rounded-lg text-sm ${visaLookupResult.includes('✅') ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-yellow-50 text-yellow-700 border border-yellow-200'}`}>
                        {visaLookupResult}
                      </div>
                    )}
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    Enter your Saudi visa number to access your account
                  </p>
                </div>
              ) : (
                <div>
                  <Label className="text-[#001F3F] font-bold">Business Email or Phone</Label>
                  <div className="relative">
                    <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Enter your business email or phone number"
                      value={loginData.email}
                      onChange={(e) => handleLoginInputChange('email', e.target.value)}
                      className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                    />
                  </div>
                  <p className="text-sm text-gray-500 mt-1">
                    You can use either your email address or phone number
                  </p>
                </div>
              )}

              <div>
                <Label className="text-[#001F3F] font-bold">Password</Label>
                <div className="relative">
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={(e) => handleLoginInputChange('password', e.target.value)}
                    className="pr-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </div>

            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl text-lg font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </Button>

            {/* Forgot Password & Email Recovery */}
            <div className="space-y-3">
              <div className="flex justify-center space-x-1">
                <button
                  onClick={() => setViewMode('forgot-password')}
                  className="text-[#00BFFF] hover:text-[#0099CC] transition-colors flex items-center gap-1"
                  disabled={loading}
                >
                  <KeyRound className="h-3 w-3" />
                  Forgot Password?
                </button>
              </div>

              <div className="flex justify-center space-x-1">
                <button
                  onClick={() => setViewMode('forgot-email')}
                  className="text-gray-500 hover:text-[#00BFFF] transition-colors flex items-center gap-1 text-sm"
                  disabled={loading}
                >
                  <Mail className="h-3 w-3" />
                  Forgot your email?
                </button>
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-gray-600">Don't have an account?</p>
              <Button
                variant="outline"
                onClick={() => setViewMode('register')}
                className="w-full border-[#00BFFF] text-[#00BFFF] hover:bg-[#00BFFF] hover:text-white rounded-xl"
              >
                Create Account
              </Button>
            </div>

            <div className="text-center text-sm text-gray-500 space-y-2">
              <p>
                {userType === 'pilgrim' 
                  ? 'Pilgrims: Use your visa number to sign in'
                  : 'Businesses: Use your registered email address'
                }
              </p>
              <button
                onClick={() => setUserType(userType === 'pilgrim' ? 'business' : 'pilgrim')}
                className="text-[#00BFFF] hover:text-[#0099CC] transition-colors underline"
              >
                Switch to {userType === 'pilgrim' ? 'business' : 'pilgrim'} login
              </button>
              
              <div className="pt-2 border-t border-gray-200">
                <p className="text-xs text-gray-400">
                  Need help? Use "Forgot Password?" or "Forgot your email?" above
                </p>
              </div>
            </div>

            <p className="text-center text-gray-500 text-sm">
              Powered by Alinma Bank
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}