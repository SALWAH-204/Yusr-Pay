import React, { useState } from 'react'
import { Eye, EyeOff, User, Mail, Phone, FileText, Building, MapPin, CheckCircle, Loader2, ArrowLeft } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { projectId, publicAnonKey } from '../utils/supabase/info'

interface OnboardingFlowProps {
  onRegistrationSuccess: () => void
  onBackToLogin: () => void
}

interface UserFormData {
  fullName: string
  email: string
  phoneNumber: string
  password: string
  visaNumber: string
  nationality: string
}

interface BusinessFormData {
  businessName: string
  businessAddress: string
  commercialRegNumber: string
  email: string
  phoneNumber: string
  password: string
  nationality: string
}

export function OnboardingFlow({ onRegistrationSuccess, onBackToLogin }: OnboardingFlowProps) {
  const [registrationType, setRegistrationType] = useState<'user' | 'business'>('user')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // User registration form state
  const [userFormData, setUserFormData] = useState<UserFormData>({
    fullName: '',
    email: '',
    phoneNumber: '',
    password: '',
    visaNumber: '',
    nationality: ''
  })

  // Business registration form state  
  const [businessFormData, setBusinessFormData] = useState<BusinessFormData>({
    businessName: '',
    businessAddress: '',
    commercialRegNumber: '',
    email: '',
    phoneNumber: '',
    password: '',
    nationality: ''
  })

  const nationalities = [
    'Saudi Arabian', 'Pakistani', 'Indian', 'Indonesian', 'Nigerian', 'Turkish', 
    'British', 'American', 'Egyptian', 'Moroccan', 'Bangladeshi', 'Malaysian', 
    'Iranian', 'Sudanese', 'Syrian', 'Lebanese', 'Jordanian', 'Palestinian', 
    'Yemeni', 'Tunisian', 'Algerian', 'Iraqi', 'Kuwaiti', 'Emirati', 'Qatari', 
    'Bahraini', 'Omani', 'Afghan', 'Sri Lankan', 'Nepalese', 'Filipino', 'Thai', 'Other'
  ]

  const handleUserInputChange = (field: keyof UserFormData, value: string) => {
    setUserFormData(prev => ({ ...prev, [field]: value }))
    clearMessages()
  }

  const handleBusinessInputChange = (field: keyof BusinessFormData, value: string) => {
    setBusinessFormData(prev => ({ ...prev, [field]: value }))
    clearMessages()
  }

  const clearMessages = () => {
    if (error) setError('')
    if (success) setSuccess('')
  }

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email.trim())
  }

  const validateUserForm = (): string | null => {
    // Check all fields are filled
    if (!userFormData.fullName.trim() || 
        !userFormData.email.trim() || 
        !userFormData.phoneNumber.trim() || 
        !userFormData.password || 
        !userFormData.visaNumber.trim() || 
        !userFormData.nationality) {
      return 'All fields are required'
    }

    // Validate email format
    if (!validateEmail(userFormData.email)) {
      return 'Invalid email format'
    }

    // Validate password length (min 6 characters as specified)
    if (userFormData.password.length < 6) {
      return 'Password must be at least 6 characters'
    }

    // Validate phone number (should be numeric)
    const phoneRegex = /^(\+966|966|0)?[1-9]\d{8,14}$/
    if (!phoneRegex.test(userFormData.phoneNumber.replace(/\s/g, ''))) {
      return 'Invalid phone number format'
    }

    // Validate visa number (should be numeric, 10-12 digits)
    const visaRegex = /^\d{10,12}$/
    if (!visaRegex.test(userFormData.visaNumber.replace(/\s/g, ''))) {
      return 'Visa number must be 10-12 digits'
    }

    return null
  }

  const validateBusinessForm = (): string | null => {
    // Check all fields are filled
    if (!businessFormData.businessName.trim() || 
        !businessFormData.businessAddress.trim() || 
        !businessFormData.commercialRegNumber.trim() || 
        !businessFormData.email.trim() || 
        !businessFormData.phoneNumber.trim() || 
        !businessFormData.password ||
        !businessFormData.nationality) {
      return 'All fields are required'
    }

    // Validate email format
    if (!validateEmail(businessFormData.email)) {
      return 'Invalid email format'
    }

    // Validate password length (min 6 characters as specified)
    if (businessFormData.password.length < 6) {
      return 'Password must be at least 6 characters'
    }

    // Validate phone number (should be numeric)
    const phoneRegex = /^(\+966|966|0)?[1-9]\d{8,14}$/
    if (!phoneRegex.test(businessFormData.phoneNumber.replace(/\s/g, ''))) {
      return 'Invalid phone number format'
    }

    // Validate commercial registration number
    const crRegex = /^[0-9]{10}$|^[0-9A-Z]{7,15}$/
    if (!crRegex.test(businessFormData.commercialRegNumber.replace(/\s/g, ''))) {
      return 'Invalid commercial registration number'
    }

    return null
  }

  const checkNetworkConnection = (): boolean => {
    return navigator.onLine
  }

  const handleUserRegistration = async () => {
    const validationError = validateUserForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      console.log('🚀 Submitting user registration:', {
        ...userFormData,
        password: '[HIDDEN]'
      })

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/register-pilgrim`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          email: userFormData.email.trim().toLowerCase(),
          phone: userFormData.phoneNumber.replace(/\s/g, ''),
          password: userFormData.password,
          name: userFormData.fullName.trim(),
          visaNumber: userFormData.visaNumber.replace(/\s/g, ''),
          nationality: userFormData.nationality
        })
      })

      const result = await response.json()
      console.log('📋 Registration response:', result)

      if (!response.ok) {
        // Handle specific server errors
        if (response.status === 400) {
          if (result.error?.includes('already registered')) {
            setError('Email already registered')
          } else if (result.error?.includes('visa') && result.error?.includes('already')) {
            setError('Visa number already registered')
          } else if (result.error?.includes('Invalid email')) {
            setError('Invalid email format')
          } else {
            setError('Invalid registration data')
          }
        } else if (response.status >= 500) {
          setError('Server error. Please try again later')
        } else {
          setError('Registration failed. Please try again')
        }
        return
      }

      // Registration successful
      console.log('✅ User registration successful')
      setSuccess('Account created successfully. Please log in.')
      
      // Clear form
      setUserFormData({
        fullName: '',
        email: '',
        phoneNumber: '',
        password: '',
        visaNumber: '',
        nationality: ''
      })

      // Navigate to login after showing success message
      setTimeout(() => {
        onRegistrationSuccess()
      }, 2000)

    } catch (err) {
      console.error('❌ User registration error:', err)
      
      // Check if it's a network error
      if (!checkNetworkConnection()) {
        setError('Check your internet connection')
      } else if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Check your internet connection')
      } else {
        setError('Server error. Please try again later')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleBusinessRegistration = async () => {
    const validationError = validateBusinessForm()
    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      console.log('🚀 Submitting business registration:', {
        ...businessFormData,
        password: '[HIDDEN]'
      })

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/register-business`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          email: businessFormData.email.trim().toLowerCase(),
          phone: businessFormData.phoneNumber.replace(/\s/g, ''),
          password: businessFormData.password,
          businessName: businessFormData.businessName.trim(),
          commercialRegNumber: businessFormData.commercialRegNumber.replace(/\s/g, ''),
          address: businessFormData.businessAddress.trim(),
          nationality: businessFormData.nationality
        })
      })

      const result = await response.json()
      console.log('📋 Business registration response:', result)

      if (!response.ok) {
        // Handle specific server errors
        if (response.status === 400) {
          if (result.error?.includes('already registered')) {
            setError('Email already registered')
          } else if (result.error?.includes('commercial')) {
            setError('Commercial registration number already used')
          } else if (result.error?.includes('Invalid email')) {
            setError('Invalid email format')
          } else {
            setError('Invalid registration data')
          }
        } else if (response.status >= 500) {
          setError('Server error. Please try again later')
        } else {
          setError('Registration failed. Please try again')
        }
        return
      }

      // Registration successful
      console.log('✅ Business registration successful')
      setSuccess('Account created successfully. Please log in.')
      
      // Clear form
      setBusinessFormData({
        businessName: '',
        businessAddress: '',
        commercialRegNumber: '',
        email: '',
        phoneNumber: '',
        password: '',
        nationality: ''
      })

      // Navigate to login after showing success message
      setTimeout(() => {
        onRegistrationSuccess()
      }, 2000)

    } catch (err) {
      console.error('❌ Business registration error:', err)
      
      // Check if it's a network error
      if (!checkNetworkConnection()) {
        setError('Check your internet connection')
      } else if (err instanceof TypeError && err.message.includes('fetch')) {
        setError('Check your internet connection')
      } else {
        setError('Server error. Please try again later')
      }
    } finally {
      setLoading(false)
    }
  }

  const renderMessages = () => (
    <>
      {/* Success Message */}
      {success && (
        <div className="p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 flex items-center gap-2 mb-4">
          <CheckCircle className="h-4 w-4" />
          <span>{success}</span>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 mb-4">
          {error}
        </div>
      )}
    </>
  )

  const renderUserRegistrationForm = () => (
    <div className="space-y-4">
      {/* Full Name */}
      <div>
        <Label className="text-[#001F3F]">Full Name</Label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Enter your full name"
            value={userFormData.fullName}
            onChange={(e) => handleUserInputChange('fullName', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <Label className="text-[#001F3F]">Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="email"
            placeholder="Enter your email address"
            value={userFormData.email}
            onChange={(e) => handleUserInputChange('email', e.target.value.toLowerCase())}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Phone Number */}
      <div>
        <Label className="text-[#001F3F]">Phone Number</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="tel"
            placeholder="+966 XX XXX XXXX"
            value={userFormData.phoneNumber}
            onChange={(e) => handleUserInputChange('phoneNumber', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <Label className="text-[#001F3F]">Password</Label>
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password (min 6 characters)"
            value={userFormData.password}
            onChange={(e) => handleUserInputChange('password', e.target.value)}
            className="pr-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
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

      {/* Visa Number */}
      <div>
        <Label className="text-[#001F3F]">Visa Number</Label>
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Enter your Saudi visa number"
            value={userFormData.visaNumber}
            onChange={(e) => handleUserInputChange('visaNumber', e.target.value.replace(/\D/g, ''))}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            maxLength={12}
            required
          />
        </div>
      </div>

      {/* Nationality */}
      <div>
        <Label className="text-[#001F3F]">Nationality</Label>
        <select
          value={userFormData.nationality}
          onChange={(e) => handleUserInputChange('nationality', e.target.value)}
          className="w-full p-3 rounded-xl border border-[#E0E0E0] focus:border-[#00BFFF] bg-white"
          required
        >
          <option value="">Select your nationality</option>
          {nationalities.map((nationality) => (
            <option key={nationality} value={nationality}>
              {nationality}
            </option>
          ))}
        </select>
      </div>

      {/* Register Button */}
      <Button
        onClick={handleUserRegistration}
        disabled={loading}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Account...
          </>
        ) : (
          'Register'
        )}
      </Button>
    </div>
  )

  const renderBusinessRegistrationForm = () => (
    <div className="space-y-4">
      {/* Business Name */}
      <div>
        <Label className="text-[#001F3F]">Business Name</Label>
        <div className="relative">
          <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Enter your business name"
            value={businessFormData.businessName}
            onChange={(e) => handleBusinessInputChange('businessName', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Business Address */}
      <div>
        <Label className="text-[#001F3F]">Business Address</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Enter your complete business address"
            value={businessFormData.businessAddress}
            onChange={(e) => handleBusinessInputChange('businessAddress', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Commercial Registration Number */}
      <div>
        <Label className="text-[#001F3F]">Commercial Registration Number</Label>
        <div className="relative">
          <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Enter CR number"
            value={businessFormData.commercialRegNumber}
            onChange={(e) => handleBusinessInputChange('commercialRegNumber', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <Label className="text-[#001F3F]">Email</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="email"
            placeholder="Enter your business email address"
            value={businessFormData.email}
            onChange={(e) => handleBusinessInputChange('email', e.target.value.toLowerCase())}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Phone Number */}
      <div>
        <Label className="text-[#001F3F]">Phone Number</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            type="tel"
            placeholder="+966 XX XXX XXXX"
            value={businessFormData.phoneNumber}
            onChange={(e) => handleBusinessInputChange('phoneNumber', e.target.value)}
            className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
          />
        </div>
      </div>

      {/* Password */}
      <div>
        <Label className="text-[#001F3F]">Password</Label>
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter password (min 6 characters)"
            value={businessFormData.password}
            onChange={(e) => handleBusinessInputChange('password', e.target.value)}
            className="pr-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
            required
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

      {/* Nationality */}
      <div>
        <Label className="text-[#001F3F]">Nationality</Label>
        <select
          value={businessFormData.nationality}
          onChange={(e) => handleBusinessInputChange('nationality', e.target.value)}
          className="w-full p-3 rounded-xl border border-[#E0E0E0] focus:border-[#00BFFF] bg-white"
          required
        >
          <option value="">Select nationality</option>
          {nationalities.map((nationality) => (
            <option key={nationality} value={nationality}>
              {nationality}
            </option>
          ))}
        </select>
      </div>

      {/* Register Button */}
      <Button
        onClick={handleBusinessRegistration}
        disabled={loading}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Creating Business Account...
          </>
        ) : (
          'Register'
        )}
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366] flex flex-col">
      {/* Header */}
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-3xl text-white font-bold mb-2">YusrPay</h1>
          <p className="text-white/70 font-bold">Create Your Account</p>
        </div>
      </div>

      {/* Registration Form */}
      <div className="flex-1 px-6 pb-6 flex items-center justify-center">
        <Card className="w-full max-w-md bg-white/95 backdrop-blur-sm shadow-2xl border-none rounded-3xl">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center mb-4">
              <Button
                variant="ghost"
                onClick={onBackToLogin}
                className="absolute left-4 top-4 p-2"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </div>
            <CardTitle className="text-2xl text-[#001F3F]">Create Account</CardTitle>
            <CardDescription>Join thousands using YusrPay for Hajj & Umrah</CardDescription>
          </CardHeader>

          <CardContent>
            {/* Registration Type Tabs */}
            <Tabs value={registrationType} onValueChange={(value) => setRegistrationType(value as 'user' | 'business')} className="mb-6">
              <TabsList className="grid w-full grid-cols-2 bg-[#E0E0E0]">
                <TabsTrigger value="user" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  User
                </TabsTrigger>
                <TabsTrigger value="business" className="flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Business
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {renderMessages()}

            {/* Registration Forms */}
            {registrationType === 'user' ? renderUserRegistrationForm() : renderBusinessRegistrationForm()}

            {/* Back to Login Link */}
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={onBackToLogin}
                className="text-[#00BFFF] hover:text-[#0099CC] transition-colors"
                disabled={loading}
              >
                Already have an account? Sign in
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}