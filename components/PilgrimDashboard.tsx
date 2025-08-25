import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  MapPin, 
  Headphones, 
  Calendar,
  QrCode,
  Settings,
  Bell,
  LogOut,
  Users,
  Camera,
  Globe,
  User as UserIcon,
  ChevronDown,
  Smartphone,
  Shield,
  Database
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Switch } from './ui/switch'
import { ScrollArea } from './ui/scroll-area'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu'
import { AmbientBackground } from './AmbientBackground'
import { AIAssistant } from './AIAssistant'
import { PaymentModal } from './PaymentModal'
import { TransactionHistory } from './TransactionHistory'
import { NearbyServices } from './NearbyServices'
import { QRCodeModal } from './QRCodeModal'
import { WithdrawModal } from './WithdrawModal'
import { TransferModal } from './TransferModal'
import { SupportModal } from './SupportModal'
import { BookingsModal } from './BookingsModal'
import { ATMDepositModal } from './ATMDepositModal'
import { GroupRegistration } from './GroupRegistration'
import { WalletDetails } from './WalletDetails'
import { ContactlessPayment } from './ContactlessPayment'
import { useLanguage } from '../utils/language/LanguageContext'
import mrYusrAvatar from 'figma:asset/92df0405395e63a6335f03364fc7879f4a1e1076.png'

// Extracted components and utilities
import { WalletCard } from './pilgrim/WalletCard'
import { ActionButtons } from './pilgrim/ActionButtons'
import { StatsOverview } from './pilgrim/StatsOverview'
import { QUICK_ACTIONS, ADVANCED_ACTIONS, LOCATION_SERVICES, MOCK_NOTIFICATIONS } from './pilgrim/constants'
import { PilgrimDashboardProps, WalletData, Notification, ProfileSettings } from './pilgrim/types'
import { fetchWalletData, saveProfileSettings, getInitialProfileSettings } from './pilgrim/utils'

export function PilgrimDashboard({ user, onLogout }: PilgrimDashboardProps) {
  const { t, language, setLanguage, isRTL } = useLanguage()
  const [wallet, setWallet] = useState<WalletData | null>(null)
  const [showBalance, setShowBalance] = useState(true)
  const [loading, setLoading] = useState(true)
  const [showAI, setShowAI] = useState(false)
  const [activeModal, setActiveModal] = useState<string | null>(null)
  const [currentLocation, setCurrentLocation] = useState('Makkah') // Fixed spelling
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfileSettings, setShowProfileSettings] = useState(false)
  const [showLocationSettings, setShowLocationSettings] = useState(false)
  const [showAccountSettings, setShowAccountSettings] = useState(false)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [profileSettings, setProfileSettings] = useState<ProfileSettings>({
    ...getInitialProfileSettings(user),
    language
  })
  
  useEffect(() => {
    const loadWalletData = async () => {
      try {
        const walletData = await fetchWalletData(user)
        setWallet(walletData)
        setNotifications(MOCK_NOTIFICATIONS)
      } finally {
        setLoading(false)  
      }
    }
    loadWalletData()
  }, [user])

  // Update profile settings when language changes
  useEffect(() => {
    setProfileSettings(prev => ({ ...prev, language }))
  }, [language])

  const handleLocationChange = (location: string) => {
    setCurrentLocation(location)
    setActiveModal('nearby')
  }

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as 'en' | 'ar')
    setProfileSettings(prev => ({ ...prev, language: newLanguage }))
  }

  const handleSaveProfileSettings = async () => {
    const success = await saveProfileSettings(profileSettings)
    if (success) {
      setShowProfileSettings(false)
    }
  }

  const handleWalletRefresh = async () => {
    const walletData = await fetchWalletData(user)
    setWallet(walletData)
  }

  const unreadNotifications = notifications.filter(n => !n.read).length

  if (loading) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        <AmbientBackground variant="dashboard" />
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-white text-xl font-bold">{t('common.loading')}...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Consistent ambient background */}
      <AmbientBackground variant="dashboard" />
      
      {/* Main content */}
      <div className="relative z-10 min-h-screen">
        {/* Enhanced Header with Profile Menu and Language Toggle */}
        <div className="p-6 pb-0">
          <div className="flex items-center justify-between mb-6">
            <DropdownMenu open={showProfileMenu} onOpenChange={setShowProfileMenu}>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center space-x-3 cursor-pointer hover:bg-white/5 rounded-lg p-2 transition-colors">
                  <div className="relative">
                    <Avatar className="h-14 w-14 border-2 border-white/20">
                      <AvatarImage src={profileSettings.profileImage} />
                      <AvatarFallback className="bg-[#00BFFF] text-white text-lg font-bold">
                        {profileSettings.name?.charAt(0) || 'P'}
                      </AvatarFallback>
                    </Avatar>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute -bottom-1 -right-1 h-6 w-6 bg-white/20 hover:bg-white/30 rounded-full p-0"
                    >
                      <Camera className="h-3 w-3 text-[#00BFFF]" />
                    </Button>
                  </div>
                  <div className="flex-1">
                    <h1 className="text-white text-xl font-bold flex items-center">
                      {t('common.welcome')}, {profileSettings.name}
                      <ChevronDown className="h-4 w-4 ml-2 opacity-70" />
                    </h1>
                    <p className="text-white/80 text-base font-medium">{t(currentLocation.toLowerCase())}</p>
                  </div>
                </div>
              </DropdownMenuTrigger>
              
              <DropdownMenuContent className="w-64 bg-[#001F3F]/95 backdrop-blur-md border-white/20 text-white">
                <div className="p-3 border-b border-white/20">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={profileSettings.profileImage} />
                      <AvatarFallback className="bg-[#00BFFF] text-white font-bold">
                        {profileSettings.name?.charAt(0) || 'P'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-white">{profileSettings.name}</p>
                      <p className="text-sm text-white/80 font-medium">{profileSettings.email}</p>
                    </div>
                  </div>
                </div>
                
                <DropdownMenuItem 
                  className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold"
                  onClick={() => setShowProfileSettings(true)}
                >
                  <UserIcon className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('profile.editProfile')}
                </DropdownMenuItem>
                
                <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold">
                  <Camera className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('profile.changePhoto')}
                </DropdownMenuItem>
                
                <DropdownMenuItem className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold">
                  <Globe className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('profile.language')}: {language === 'en' ? t('settings.english') : t('settings.arabic')}
                </DropdownMenuItem>
                
                <DropdownMenuItem 
                  className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold"
                  onClick={() => setShowLocationSettings(true)}
                >
                  <MapPin className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('settings.locationSettings')}
                </DropdownMenuItem>
                
                <DropdownMenuSeparator className="bg-white/20" />
                
                <DropdownMenuItem 
                  className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold"
                  onClick={() => setShowAccountSettings(true)}
                >
                  <Settings className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('settings.accountSettings')}
                </DropdownMenuItem>
                
                <DropdownMenuItem 
                  className="hover:bg-white/10 focus:bg-white/10 cursor-pointer font-bold"
                  onClick={() => setShowNotifications(true)}
                >
                  <Bell className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('nav.notifications')}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            
            <div className="flex items-center space-x-2">
              {/* Language Toggle */}
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-28 bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">EN</SelectItem>
                  <SelectItem value="ar">عر</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowNotifications(true)}
                className="text-white hover:bg-white/10 relative"
              >
                <Bell className="h-5 w-5" />
                {unreadNotifications > 0 && (
                  <div className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 rounded-full flex items-center justify-center">
                    <span className="text-xs text-white font-bold">{unreadNotifications}</span>
                  </div>
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onLogout}
                className="text-white hover:bg-white/10"
              >
                <LogOut className="h-5 w-5" />
              </Button>
            </div>
          </div>

          <WalletCard 
            wallet={wallet}
            showBalance={showBalance}
            onToggleBalance={() => setShowBalance(!showBalance)}
            onOpenWalletDetails={() => setActiveModal('wallet-details')}
          />
        </div>

        {/* Enhanced Actions and Stats with Translation */}
        <div className="p-6">
          <ActionButtons 
            title={t('actions.quickActions')}
            actions={QUICK_ACTIONS}
            onActionClick={setActiveModal}
          />
          
          <ActionButtons 
            title={t('actions.advancedFeatures')}
            actions={ADVANCED_ACTIONS}
            onActionClick={setActiveModal}
          />

          <StatsOverview showBalance={showBalance} />
        </div>

        {/* Location Services with Enhanced High Contrast and Fixed Spelling */}
        <div className="px-6 pb-6">
          <h2 className="text-white text-xl font-bold mb-4">Services by Location</h2>
          <div className="space-y-3">
            {LOCATION_SERVICES.map((location) => (
              <Card
                key={location.location}
                className={`bg-white/98 backdrop-blur-sm border-none cursor-pointer hover:bg-white/95 transition-all shadow-xl ${
                  currentLocation === location.location ? 'ring-2 ring-[#00BFFF]' : ''
                }`}
                onClick={() => handleLocationChange(location.location)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl">{location.emoji}</span>
                      <div>
                        <h3 className="text-[#1A1A1A] font-bold text-lg">
                          {t(location.location.toLowerCase())}
                        </h3>
                        <p className="text-[#555555] text-base font-medium">
                          {location.services.length} {t('servicesAvailable')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary" className="bg-[#00BFFF] text-white font-bold">
                        {location.services.length}
                      </Badge>
                      {currentLocation === location.location && (
                        <div className="w-3 h-3 bg-[#00BFFF] rounded-full animate-pulse"></div>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {location.services.map((service) => (
                      <Badge
                        key={service}
                        variant="secondary"
                        className="bg-gray-200 text-[#1A1A1A] text-xs font-bold"
                      >
                        {service}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Main Navigation with High Contrast and Translation */}
        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-4">
            <Button
              onClick={() => setActiveModal('nearby')}
              className="flex items-center justify-center space-x-2 p-6 bg-white/98 hover:bg-white/95 text-[#1A1A1A] border-none rounded-xl shadow-xl font-bold text-base"
            >
              <MapPin className="h-6 w-6 text-[#00BFFF]" />
              <span>{t('actions.nearbyShops')}</span>
            </Button>
            
            <Button
              onClick={() => setActiveModal('support')}
              className="flex items-center justify-center space-x-2 p-6 bg-white/98 hover:bg-white/95 text-[#1A1A1A] border-none rounded-xl shadow-xl font-bold text-base"
            >
              <Headphones className="h-6 w-6 text-[#00BFFF]" />
              <span>{t('actions.support')}</span>
            </Button>
            
            <Button
              onClick={() => setActiveModal('bookings')}
              className="flex items-center justify-center space-x-2 p-6 bg-white/98 hover:bg-white/95 text-[#1A1A1A] border-none rounded-xl shadow-xl font-bold text-base"
            >
              <Calendar className="h-6 w-6 text-[#00BFFF]" />
              <span>{t('actions.myBookings')}</span>
            </Button>
            
            <Button
              onClick={() => setActiveModal('qr')}
              className="flex items-center justify-center space-x-2 p-6 bg-white/98 hover:bg-white/95 text-[#1A1A1A] border-none rounded-xl shadow-xl font-bold text-base"
            >
              <QrCode className="h-6 w-6 text-[#00BFFF]" />
              <span>{t('actions.myQRCode')}</span>
            </Button>
          </div>
        </div>

        {/* Enhanced Floating AI Assistant */}
        <Button
          onClick={() => setShowAI(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-[#00BFFF] to-[#0099CC] hover:from-[#0099CC] hover:to-[#007ACC] shadow-xl border-none p-0 transition-all hover:scale-110 z-50"
        >
          <div className="relative">
            <img 
              src={mrYusrAvatar}
              alt="Mr. Yusr" 
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
          </div>
        </Button>

        {/* Profile Settings Modal with High Contrast and Translation */}
        <Dialog open={showProfileSettings} onOpenChange={setShowProfileSettings}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-md backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <UserIcon className="h-6 w-6 text-[#00BFFF]" />
                <span>{t('profile.editProfile')}</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={profileSettings.profileImage} />
                  <AvatarFallback className="bg-[#00BFFF] text-white font-bold">
                    {profileSettings.name?.charAt(0) || 'P'}
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm" className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                  <Camera className="h-4 w-4 mr-2 text-[#00BFFF]" />
                  {t('profile.changePhoto')}
                </Button>
              </div>

              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A]">{t('profile.name')}</Label>
                <Input
                  value={profileSettings.name}
                  onChange={(e) => setProfileSettings({...profileSettings, name: e.target.value})}
                  className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A]">{t('profile.phone')}</Label>
                <Input
                  value={profileSettings.phone}
                  onChange={(e) => setProfileSettings({...profileSettings, phone: e.target.value})}
                  className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                />
              </div>

              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A]">{t('profile.language')}</Label>
                <Select value={profileSettings.language} onValueChange={(value) => handleLanguageChange(value)}>
                  <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">{t('settings.english')}</SelectItem>
                    <SelectItem value="ar">{t('settings.arabic')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A]">{t('profile.location')}</Label>
                <Select value={profileSettings.location} onValueChange={(value) => setProfileSettings({...profileSettings, location: value})}>
                  <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Makkah">{t('makkah')}</SelectItem>
                    <SelectItem value="Madinah">{t('madinah')}</SelectItem>
                    <SelectItem value="Mina">{t('mina')}</SelectItem>
                    <SelectItem value="Arafat">{t('arafat')}</SelectItem>
                    <SelectItem value="Muzdalifah">{t('muzdalifah')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.notifications')}</Label>
                  <p className="text-sm text-[#555555] font-medium">Receive app notifications</p>
                </div>
                <Switch
                  checked={profileSettings.notifications}
                  onCheckedChange={(checked) => setProfileSettings({...profileSettings, notifications: checked})}
                />
              </div>

              <div className="flex space-x-2 pt-4">
                <Button onClick={handleSaveProfileSettings} className="flex-1 bg-[#00BFFF] hover:bg-[#0099CC] font-bold">
                  {t('profile.saveChanges')}
                </Button>
                <Button variant="outline" onClick={() => setShowProfileSettings(false)} className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                  {t('common.cancel')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Location Settings Modal */}
        <Dialog open={showLocationSettings} onOpenChange={setShowLocationSettings}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-md backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <MapPin className="h-6 w-6 text-[#00BFFF]" />
                <span>{t('settings.locationSettings')}</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A]">Current Location</Label>
                <Select value={currentLocation} onValueChange={setCurrentLocation}>
                  <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Makkah">{t('makkah')}</SelectItem>
                    <SelectItem value="Madinah">{t('madinah')}</SelectItem>
                    <SelectItem value="Mina">{t('mina')}</SelectItem>
                    <SelectItem value="Arafat">{t('arafat')}</SelectItem>
                    <SelectItem value="Muzdalifah">{t('muzdalifah')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-bold text-[#1A1A1A] text-base">Auto Location Updates</Label>
                  <p className="text-sm text-[#555555] font-medium">Automatically update location based on GPS</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-bold text-[#1A1A1A] text-base">Location Sharing</Label>
                  <p className="text-sm text-[#555555] font-medium">Share location with emergency contacts</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label className="font-bold text-[#1A1A1A] text-base">Nearby Services Alerts</Label>
                  <p className="text-sm text-[#555555] font-medium">Get notified about nearby services and shops</p>
                </div>
                <Switch defaultChecked />
              </div>

              <div className="flex space-x-2 pt-4">
                <Button className="flex-1 bg-[#00BFFF] hover:bg-[#0099CC] font-bold">
                  {t('common.save')}
                </Button>
                <Button variant="outline" onClick={() => setShowLocationSettings(false)} className="flex-1 border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                  {t('common.cancel')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Account Settings Modal */}
        <Dialog open={showAccountSettings} onOpenChange={setShowAccountSettings}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-md backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <Settings className="h-6 w-6 text-[#00BFFF]" />
                <span>{t('settings.accountSettings')}</span>
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                <Shield className="h-5 w-5 mr-3 text-[#00BFFF]" />
                <span>Change Password</span>
              </Button>
              
              <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                <Smartphone className="h-5 w-5 mr-3 text-[#00BFFF]" />
                <span>Two-Factor Authentication</span>
              </Button>
              
              <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                <Database className="h-5 w-5 mr-3 text-[#00BFFF]" />
                <span>Privacy Settings</span>
              </Button>

              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <Label className="font-bold text-[#1A1A1A] text-base">Account Status</Label>
                  <p className="text-sm text-green-600 font-medium">Active & Verified</p>
                </div>
                <Badge className="bg-green-100 text-green-800 font-bold">Verified</Badge>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button onClick={() => setShowAccountSettings(false)} className="w-full bg-[#00BFFF] hover:bg-[#0099CC] font-bold">
                  {t('common.close')}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Notifications Modal with High Contrast */}
        <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-md backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <Bell className="h-6 w-6 text-[#00BFFF]" />
                <span>{t('nav.notifications')}</span>
              </DialogTitle>
            </DialogHeader>
            <ScrollArea className="max-h-96">
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-3 rounded-lg border ${
                      notification.read ? 'bg-gray-50 border-gray-200' : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-bold text-base text-[#1A1A1A]">{notification.title}</h4>
                        <p className="text-[#555555] text-sm mt-1 font-medium">{notification.message}</p>
                        <p className="text-[#777777] text-sm mt-2 font-medium">
                          {new Date(notification.timestamp).toLocaleString()}
                        </p>
                      </div>
                      {!notification.read && (
                        <div className="w-3 h-3 bg-[#00BFFF] rounded-full mt-1"></div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
            <Button
              onClick={() => {
                setNotifications(notifications.map(n => ({ ...n, read: true })))
                setShowNotifications(false)
              }}
              className="w-full bg-[#00BFFF] hover:bg-[#0099CC] font-bold"
            >
              Mark All as Read
            </Button>
          </DialogContent>
        </Dialog>

        {/* All Modals - maintaining existing functionality */}
        {activeModal === 'add-money' && (
          <PaymentModal
            type="add-money"
            onClose={() => setActiveModal(null)}
            onSuccess={handleWalletRefresh}
            user={user}
          />
        )}

        {activeModal === 'atm-deposit' && (
          <ATMDepositModal
            user={user}
            onClose={() => setActiveModal(null)}
            onSuccess={handleWalletRefresh}
          />
        )}

        {activeModal === 'withdraw' && (
          <WithdrawModal
            user={user}
            onClose={() => setActiveModal(null)}
            onSuccess={handleWalletRefresh}
          />
        )}

        {activeModal === 'transfer' && (
          <TransferModal
            user={user}
            onClose={() => setActiveModal(null)}
            onSuccess={handleWalletRefresh}
          />
        )}

        {activeModal === 'history' && (
          <TransactionHistory
            user={user}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'wallet-details' && (
          <WalletDetails
            user={user}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'contactless' && (
          <ContactlessPayment
            user={user}
            onClose={() => setActiveModal(null)}
            onPaymentSuccess={(amount, merchant) => {
              console.log(`Payment successful: ${amount} to ${merchant}`)
              handleWalletRefresh()
            }}
          />
        )}

        {activeModal === 'group-registration' && (
          <GroupRegistration
            user={user}
            onClose={() => setActiveModal(null)}
            onSuccess={() => {
              console.log('Group registration successful')
            }}
          />
        )}

        {activeModal === 'qr' && (
          <QRCodeModal
            user={user}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'support' && (
          <SupportModal
            user={user}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'bookings' && (
          <BookingsModal
            user={user}
            onClose={() => setActiveModal(null)}
          />
        )}

        {activeModal === 'nearby' && (
          <NearbyServices
            location={currentLocation}
            onClose={() => setActiveModal(null)}
          />
        )}

        {showAI && (
          <AIAssistant
            user={user}
            onClose={() => setShowAI(false)}
          />
        )}
      </div>
    </div>
  )
}