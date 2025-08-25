import React, { useState } from 'react'
import { ArrowLeft, Mail, Phone, FileText, Building, CheckCircle, Loader2, Eye, EyeOff, Send, Shield } from 'lucide-react'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { supabase } from '../utils/supabase/client'
import { projectId, publicAnonKey } from '../utils/supabase/info'

interface PasswordRecoveryProps {
  onBackToLogin: () => void
  onRecoverySuccess: (message: string) => void
  recoveryType: 'password' | 'email'
}

type RecoveryStep = 'input' | 'verification' | 'reset' | 'success'

interface RecoveryData {
  emailOrPhone: string
  visaNumber: string
  businessNumber: string
  verificationCode: string
  newPassword: string
  confirmPassword: string
}

export function PasswordRecovery({ onBackToLogin, onRecoverySuccess, recoveryType }: PasswordRecoveryProps) {
  const [currentStep, setCurrentStep] = useState<RecoveryStep>('input')
  const [recoveryMethod, setRecoveryMethod] = useState<'email' | 'phone' | 'visa' | 'business'>('email')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [maskedInfo, setMaskedInfo] = useState('')
  const [resendCooldown, setResendCooldown] = useState(0)

  const [recoveryData, setRecoveryData] = useState<RecoveryData>({
    emailOrPhone: '',
    visaNumber: '',
    businessNumber: '',
    verificationCode: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleInputChange = (field: keyof RecoveryData, value: string) => {
    setRecoveryData(prev => ({ ...prev, [field]: value }))
    clearMessages()
  }

  const clearMessages = () => {
    if (error) setError('')
    if (success) setSuccess('')
  }

  const checkNetworkConnection = (): boolean => {
    return navigator.onLine
  }

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email.trim())
  }

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^(\+966|966|0)?[1-9]\d{8,14}$/
    return phoneRegex.test(phone.replace(/\s/g, ''))
  }

  const validateVisa = (visa: string): boolean => {
    const visaRegex = /^\d{10,12}$/
    return visaRegex.test(visa.replace(/\s/g, ''))
  }

  const validateBusinessNumber = (number: string): boolean => {
    const businessRegex = /^[0-9]{10}$|^[0-9A-Z]{7,15}$/
    return businessRegex.test(number.replace(/\s/g, ''))
  }

  const startResendCooldown = () => {
    setResendCooldown(60)
    const timer = setInterval(() => {
      setResendCooldown(prev => {
        if (prev <= 1) {
          clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleInitiateRecovery = async () => {
    if (!checkNetworkConnection()) {
      setError('Check your internet connection')
      return
    }

    // Validate input based on recovery method
    let validationError = ''
    let endpoint = ''
    let requestBody: any = {}

    if (recoveryType === 'password') {
      if (recoveryMethod === 'email') {
        if (!recoveryData.emailOrPhone.trim()) {
          validationError = 'Please enter your email address'
        } else if (!validateEmail(recoveryData.emailOrPhone)) {
          validationError = 'Please enter a valid email address'
        } else {
          endpoint = 'auth/forgot-password-email'
          requestBody = { email: recoveryData.emailOrPhone.trim().toLowerCase() }
        }
      } else if (recoveryMethod === 'phone') {
        if (!recoveryData.emailOrPhone.trim()) {
          validationError = 'Please enter your phone number'
        } else if (!validatePhone(recoveryData.emailOrPhone)) {
          validationError = 'Please enter a valid phone number'
        } else {
          endpoint = 'auth/forgot-password-phone'
          requestBody = { phone: recoveryData.emailOrPhone.replace(/\s/g, '') }
        }
      } else if (recoveryMethod === 'visa') {
        if (!recoveryData.visaNumber.trim()) {
          validationError = 'Please enter your visa number'
        } else if (!validateVisa(recoveryData.visaNumber)) {
          validationError = 'Please enter a valid visa number (10-12 digits)'
        } else {
          endpoint = 'auth/forgot-password-visa'
          requestBody = { visaNumber: recoveryData.visaNumber.replace(/\s/g, '') }
        }
      }
    } else { // email recovery
      if (recoveryMethod === 'phone') {
        if (!recoveryData.emailOrPhone.trim()) {
          validationError = 'Please enter your phone number'
        } else if (!validatePhone(recoveryData.emailOrPhone)) {
          validationError = 'Please enter a valid phone number'
        } else {
          endpoint = 'auth/recover-email-phone'
          requestBody = { phone: recoveryData.emailOrPhone.replace(/\s/g, '') }
        }
      } else if (recoveryMethod === 'visa') {
        if (!recoveryData.visaNumber.trim()) {
          validationError = 'Please enter your visa number'
        } else if (!validateVisa(recoveryData.visaNumber)) {
          validationError = 'Please enter a valid visa number (10-12 digits)'
        } else {
          endpoint = 'auth/recover-email-visa'
          requestBody = { visaNumber: recoveryData.visaNumber.replace(/\s/g, '') }
        }
      } else if (recoveryMethod === 'business') {
        if (!recoveryData.businessNumber.trim()) {
          validationError = 'Please enter your commercial registration number'
        } else if (!validateBusinessNumber(recoveryData.businessNumber)) {
          validationError = 'Please enter a valid commercial registration number'
        } else {
          endpoint = 'auth/recover-email-business'
          requestBody = { commercialRegNumber: recoveryData.businessNumber.replace(/\s/g, '') }
        }
      }
    }

    if (validationError) {
      setError(validationError)
      return
    }

    setLoading(true)
    setError('')
    setSuccess('')

    try {
      console.log(`🚀 Initiating ${recoveryType} recovery:`, requestBody)

      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify(requestBody)
      })

      const result = await response.json()
      console.log('📋 Recovery response:', result)

      if (!response.ok) {
        if (response.status === 404) {
          if (recoveryType === 'password') {
            if (recoveryMethod === 'email') {
              setError('Email address not found')
            } else if (recoveryMethod === 'phone') {
              setError('Phone number not found')
            } else {
              setError('Visa number not found')
            }
          } else {
            if (recoveryMethod === 'phone') {
              setError('Phone number not found')
            } else if (recoveryMethod === 'visa') {
              setError('Visa number not found')
            } else {
              setError('Commercial registration number not found')
            }
          }
        } else if (response.status === 429) {
          setError('Too many attempts. Please try again in 15 minutes')
        } else if (response.status === 400) {
          setError(result.error || 'Invalid information provided')
        } else if (response.status >= 500) {
          setError('Server error. Please try again later')
        } else {
          setError(result.error || 'Recovery request failed')
        }
        return
      }

      // Handle different recovery responses
      if (recoveryType === 'email') {
        // For email recovery, show the masked email or phone
        if (result.maskedEmail) {
          setMaskedInfo(result.maskedEmail)
          setSuccess(`Your email address is: ${result.maskedEmail}`)
          setCurrentStep('success')
        } else if (result.sent) {
          setSuccess('Your email address has been sent to your phone number')
          setCurrentStep('success')
        }
      } else {
        // For password recovery, proceed to verification
        if (result.sent) {
          setSuccess(
            recoveryMethod === 'email' 
              ? 'Password reset link sent to your email'
              : 'Verification code sent to your phone'
          )
          if (recoveryMethod === 'phone' || recoveryMethod === 'visa') {
            setCurrentStep('verification')
            startResendCooldown()
          } else {
            setCurrentStep('success')
          }
        }
      }

    } catch (err) {
      console.error('❌ Recovery error:', err)
      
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

  const handleVerifyCode = async () => {
    if (!recoveryData.verificationCode.trim()) {
      setError('Please enter the verification code')
      return
    }

    if (recoveryData.verificationCode.length !== 6) {
      setError('Verification code must be 6 digits')
      return
    }

    if (!checkNetworkConnection()) {
      setError('Check your internet connection')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/verify-reset-code`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          code: recoveryData.verificationCode,
          phone: recoveryMethod === 'phone' ? recoveryData.emailOrPhone.replace(/\s/g, '') : undefined,
          visaNumber: recoveryMethod === 'visa' ? recoveryData.visaNumber.replace(/\s/g, '') : undefined
        })
      })

      const result = await response.json()

      if (!response.ok) {
        if (response.status === 400) {
          if (result.error?.includes('expired')) {
            setError('Reset code expired. Please request a new one')
          } else if (result.error?.includes('invalid')) {
            setError('Invalid verification code. Please check and try again')
          } else {
            setError('Invalid or expired verification code')
          }
        } else if (response.status === 429) {
          setError('Too many verification attempts. Please wait 5 minutes')
        } else if (response.status >= 500) {
          setError('Server error. Please try again later')
        } else {
          setError('Verification failed. Please try again')
        }
        return
      }

      if (result.verified) {
        setSuccess('Code verified successfully!')
        setCurrentStep('reset')
      }

    } catch (err) {
      console.error('❌ Verification error:', err)
      if (!checkNetworkConnection()) {
        setError('Check your internet connection')
      } else {
        setError('Verification failed. Please try again')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async () => {
    if (!recoveryData.newPassword) {
      setError('Please enter a new password')
      return
    }

    if (recoveryData.newPassword.length < 6) {
      setError('New password must be at least 6 characters')
      return
    }

    if (recoveryData.newPassword !== recoveryData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (!checkNetworkConnection()) {
      setError('Check your internet connection')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(`https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/auth/reset-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          newPassword: recoveryData.newPassword,
          code: recoveryData.verificationCode,
          phone: recoveryMethod === 'phone' ? recoveryData.emailOrPhone.replace(/\s/g, '') : undefined,
          visaNumber: recoveryMethod === 'visa' ? recoveryData.visaNumber.replace(/\s/g, '') : undefined
        })
      })

      const result = await response.json()

      if (!response.ok) {
        if (response.status === 400) {
          if (result.error?.includes('expired')) {
            setError('Reset session expired. Please start over')
          } else if (result.error?.includes('password')) {
            setError('New password must be at least 6 characters')
          } else {
            setError('Invalid or expired reset session')
          }
        } else if (response.status === 429) {
          setError('Too many reset attempts. Please wait before trying again')
        } else if (response.status >= 500) {
          setError('Server error. Please try again later')
        } else {
          setError('Password reset failed. Please try again')
        }
        return
      }

      if (result.success) {
        setSuccess('Your password has been reset successfully.')
        setCurrentStep('success')
        
        // Navigate back to login after showing success
        setTimeout(() => {
          onRecoverySuccess('Your password has been reset successfully. Please log in with your new password.')
        }, 2000)
      }

    } catch (err) {
      console.error('❌ Password reset error:', err)
      if (!checkNetworkConnection()) {
        setError('Check your internet connection')
      } else {
        setError('Password reset failed. Please try again')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResendCode = async () => {
    if (resendCooldown > 0) return
    
    setError('')
    await handleInitiateRecovery()
  }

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

  const renderInputStep = () => (
    <div className="space-y-6">
      {recoveryType === 'password' ? (
        <>
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold text-[#001F3F] mb-2">Reset Your Password</h3>
            <p className="text-gray-600">Choose how you'd like to reset your password</p>
          </div>

          <Tabs value={recoveryMethod} onValueChange={(value) => setRecoveryMethod(value as 'email' | 'phone' | 'visa')}>
            <TabsList className="grid w-full grid-cols-3 bg-[#E0E0E0]">
              <TabsTrigger value="email" className="flex items-center gap-1 text-xs">
                <Mail className="h-3 w-3" />
                Email
              </TabsTrigger>
              <TabsTrigger value="phone" className="flex items-center gap-1 text-xs">
                <Phone className="h-3 w-3" />
                Phone
              </TabsTrigger>
              <TabsTrigger value="visa" className="flex items-center gap-1 text-xs">
                <FileText className="h-3 w-3" />
                Visa
              </TabsTrigger>
            </TabsList>

            <TabsContent value="email" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={recoveryData.emailOrPhone}
                    onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  We'll send a password reset link to your email
                </p>
              </div>
            </TabsContent>

            <TabsContent value="phone" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="+966 XX XXX XXXX"
                    value={recoveryData.emailOrPhone}
                    onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  We'll send a verification code to your phone
                </p>
              </div>
            </TabsContent>

            <TabsContent value="visa" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Visa Number</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Enter your visa number"
                    value={recoveryData.visaNumber}
                    onChange={(e) => handleInputChange('visaNumber', e.target.value.replace(/\D/g, ''))}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                    maxLength={12}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  We'll send a verification code to your registered phone
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </>
      ) : (
        <>
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold text-[#001F3F] mb-2">Recover Your Email</h3>
            <p className="text-gray-600">Enter your information to find your email address</p>
          </div>

          <Tabs value={recoveryMethod} onValueChange={(value) => setRecoveryMethod(value as 'phone' | 'visa' | 'business')}>
            <TabsList className="grid w-full grid-cols-3 bg-[#E0E0E0]">
              <TabsTrigger value="phone" className="flex items-center gap-1 text-xs">
                <Phone className="h-3 w-3" />
                Phone
              </TabsTrigger>
              <TabsTrigger value="visa" className="flex items-center gap-1 text-xs">
                <FileText className="h-3 w-3" />
                Visa
              </TabsTrigger>
              <TabsTrigger value="business" className="flex items-center gap-1 text-xs">
                <Building className="h-3 w-3" />
                Business
              </TabsTrigger>
            </TabsList>

            <TabsContent value="phone" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="tel"
                    placeholder="+966 XX XXX XXXX"
                    value={recoveryData.emailOrPhone}
                    onChange={(e) => handleInputChange('emailOrPhone', e.target.value)}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="visa" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Visa Number</Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Enter your visa number"
                    value={recoveryData.visaNumber}
                    onChange={(e) => handleInputChange('visaNumber', e.target.value.replace(/\D/g, ''))}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                    maxLength={12}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="business" className="space-y-4">
              <div>
                <Label className="text-[#001F3F]">Commercial Registration Number</Label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Enter your CR number"
                    value={recoveryData.businessNumber}
                    onChange={(e) => handleInputChange('businessNumber', e.target.value)}
                    className="pl-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
                  />
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}

      <Button
        onClick={handleInitiateRecovery}
        disabled={loading}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            {recoveryType === 'password' ? 'Sending Reset...' : 'Finding Email...'}
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            {recoveryType === 'password' ? 'Send Reset' : 'Find Email'}
          </>
        )}
      </Button>
    </div>
  )

  const renderVerificationStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <Shield className="h-12 w-12 text-[#00BFFF] mx-auto mb-4" />
        <h3 className="text-lg font-bold text-[#001F3F] mb-2">Enter Verification Code</h3>
        <p className="text-gray-600">
          We sent a 6-digit code to your {recoveryMethod === 'phone' ? 'phone number' : 'registered phone'}
        </p>
      </div>

      <div>
        <Label className="text-[#001F3F]">Verification Code</Label>
        <Input
          type="text"
          placeholder="Enter 6-digit code"
          value={recoveryData.verificationCode}
          onChange={(e) => handleInputChange('verificationCode', e.target.value.replace(/\D/g, '').slice(0, 6))}
          className="text-center text-2xl tracking-widest rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
          maxLength={6}
        />
      </div>

      <Button
        onClick={handleVerifyCode}
        disabled={loading || recoveryData.verificationCode.length !== 6}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Verifying...
          </>
        ) : (
          'Verify Code'
        )}
      </Button>

      <div className="text-center">
        <button
          onClick={handleResendCode}
          disabled={resendCooldown > 0 || loading}
          className="text-[#00BFFF] hover:text-[#0099CC] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : 'Resend Code'}
        </button>
      </div>
    </div>
  )

  const renderResetStep = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-lg font-bold text-[#001F3F] mb-2">Create New Password</h3>
        <p className="text-gray-600">Enter your new password below</p>
      </div>

      <div>
        <Label className="text-[#001F3F]">New Password</Label>
        <div className="relative">
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter new password (min 6 characters)"
            value={recoveryData.newPassword}
            onChange={(e) => handleInputChange('newPassword', e.target.value)}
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

      <div>
        <Label className="text-[#001F3F]">Confirm New Password</Label>
        <div className="relative">
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your new password"
            value={recoveryData.confirmPassword}
            onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
            className="pr-10 rounded-xl border-[#E0E0E0] focus:border-[#00BFFF]"
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <Button
        onClick={handleResetPassword}
        disabled={loading || !recoveryData.newPassword || !recoveryData.confirmPassword}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Resetting Password...
          </>
        ) : (
          'Reset Password'
        )}
      </Button>
    </div>
  )

  const renderSuccessStep = () => (
    <div className="space-y-6 text-center">
      <CheckCircle className="h-16 w-16 text-green-500 mx-auto" />
      
      {recoveryType === 'password' ? (
        <>
          <h3 className="text-lg font-bold text-[#001F3F]">Password Reset Successfully!</h3>
          <p className="text-gray-600">
            Your password has been reset. You can now log in with your new password.
          </p>
        </>
      ) : (
        <>
          <h3 className="text-lg font-bold text-[#001F3F]">Email Found!</h3>
          {maskedInfo && (
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl">
              <p className="text-gray-600 mb-2">Your email address is:</p>
              <p className="text-lg font-mono text-[#001F3F]">{maskedInfo}</p>
            </div>
          )}
        </>
      )}

      <Button
        onClick={() => onRecoverySuccess(success)}
        className="w-full bg-[#00BFFF] hover:bg-[#0099CC] text-white py-4 rounded-xl transition-all duration-300 transform hover:scale-105"
      >
        Back to Login
      </Button>
    </div>
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366] flex flex-col">
      {/* Header */}
      <div className="p-6">
        <div className="text-center">
          <h1 className="text-3xl text-white font-bold mb-2">YusrPay</h1>
          <p className="text-white/70 font-bold">Account Recovery</p>
        </div>
      </div>

      {/* Recovery Form */}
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
            <CardTitle className="text-2xl text-[#001F3F]">
              {recoveryType === 'password' ? 'Reset Password' : 'Recover Email'}
            </CardTitle>
            <CardDescription>
              {recoveryType === 'password' 
                ? 'Get back into your account securely'
                : 'Find your registered email address'
              }
            </CardDescription>
          </CardHeader>

          <CardContent>
            {renderMessages()}

            {currentStep === 'input' && renderInputStep()}
            {currentStep === 'verification' && renderVerificationStep()}
            {currentStep === 'reset' && renderResetStep()}
            {currentStep === 'success' && renderSuccessStep()}

            {/* Back to Login Link */}
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={onBackToLogin}
                className="text-[#00BFFF] hover:text-[#0099CC] transition-colors"
                disabled={loading}
              >
                Back to Login
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}