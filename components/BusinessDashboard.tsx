import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  Store, 
  Bell,
  LogOut,
  BarChart3,
  PieChart,
  QrCode,
  Settings,
  Camera,
  Upload,
  Shield,
  Smartphone,
  Database,
  AlertCircle,
  Download,
  Wifi,
  Globe,
  FileText
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Switch } from './ui/switch'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Textarea } from './ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog'
import { ScrollArea } from './ui/scroll-area'
import { AmbientBackground } from './AmbientBackground'
import { useLanguage } from '../utils/language/LanguageContext'

// Extracted components and utilities
import { StatsCards } from './business/StatsCards'
import { OverviewPanels } from './business/OverviewPanels'
import { ToolsPanel } from './business/ToolsPanel'
import { AnalyticsCharts } from './business/AnalyticsCharts'
import { ReportsPanels } from './business/ReportsPanels'
import { MOCK_BUSINESS_STATS, MOCK_TRANSACTIONS, MOCK_NOTIFICATIONS, DEFAULT_BUSINESS_SETTINGS } from './business/constants'
import { BusinessDashboardProps, BusinessStats, Transaction, Notification, BusinessSettings } from './business/types'
import { formatCurrency, getStatusColor } from './business/utils'

export function BusinessDashboard({ user, onLogout }: BusinessDashboardProps) {
  const { t, language, setLanguage, isRTL } = useLanguage()
  const [stats, setStats] = useState<BusinessStats | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [showRevenue, setShowRevenue] = useState(true)
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [activeSettingsTab, setActiveSettingsTab] = useState('profile')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showAllTransactions, setShowAllTransactions] = useState(false)
  
  const [businessSettings, setBusinessSettings] = useState<BusinessSettings>({
    businessName: user.user_metadata?.business_name || 'Your Business',
    email: user.email || '',
    phone: user.user_metadata?.phone || '',
    address: user.user_metadata?.address || '',
    website: user.user_metadata?.website || '',
    description: user.user_metadata?.description || '',
    language: language,
    ...DEFAULT_BUSINESS_SETTINGS
  })

  useEffect(() => {
    fetchBusinessData()
  }, [user])

  // Update business settings when language changes
  useEffect(() => {
    setBusinessSettings(prev => ({ ...prev, language }))
  }, [language])

  const fetchBusinessData = async () => {
    try {
      setLoading(true)
      // Using mock data
      setStats(MOCK_BUSINESS_STATS)
      setTransactions(MOCK_TRANSACTIONS)
      setNotifications(MOCK_NOTIFICATIONS)
    } catch (error) {
      console.error('Failed to fetch business data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLanguageChange = (newLanguage: string) => {
    setLanguage(newLanguage as 'en' | 'ar')
    setBusinessSettings(prev => ({ ...prev, language: newLanguage }))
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
        {/* Header with Language Toggle */}
        <div className="p-6 pb-0">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12 border-2 border-white/20">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback className="bg-[#00BFFF] text-white text-lg font-bold">
                  {businessSettings.businessName?.charAt(0) || 'B'}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-white text-xl font-bold">
                  {businessSettings.businessName}
                </h1>
                <p className="text-white/80 text-base font-medium">{t('nav.dashboard')}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {/* Language Toggle */}
              <Select value={language} onValueChange={handleLanguageChange}>
                <SelectTrigger className="w-28 bg-white/10 border-white/20 text-white hover:bg-white/20">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="en">English</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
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

          {stats && (
            <StatsCards 
              stats={stats}
              showRevenue={showRevenue}
              onToggleRevenue={() => setShowRevenue(!showRevenue)}
            />
          )}
        </div>

        {/* Enhanced Main Content with Reports Tab */}
        <div className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-5 bg-white/10 backdrop-blur-sm">
              <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                <BarChart3 className="h-4 w-4 mr-2" />
                {t('nav.overview')}
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                <PieChart className="h-4 w-4 mr-2" />
                {t('nav.analytics')}
              </TabsTrigger>
              <TabsTrigger value="reports" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                <FileText className="h-4 w-4 mr-2" />
                {t('business.reports')}
              </TabsTrigger>
              <TabsTrigger value="tools" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                <QrCode className="h-4 w-4 mr-2" />
                {t('nav.tools')}
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                <Settings className="h-4 w-4 mr-2" />
                {t('nav.settings')}
              </TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-4">
              {stats && (
                <OverviewPanels 
                  stats={stats}
                  transactions={transactions}
                  onShowAllTransactions={() => setShowAllTransactions(true)}
                />
              )}
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-4">
              <AnalyticsCharts currency={businessSettings.currency} />
            </TabsContent>

            {/* New Reports Tab */}
            <TabsContent value="reports" className="space-y-4">
              <ReportsPanels currency={businessSettings.currency} />
            </TabsContent>

            {/* Tools Tab */}
            <TabsContent value="tools" className="space-y-4">
              <ToolsPanel user={user} businessSettings={businessSettings} />
            </TabsContent>

            {/* Settings Tab with Language Integration */}
            <TabsContent value="settings" className="space-y-4">
              <Tabs value={activeSettingsTab} onValueChange={setActiveSettingsTab} className="w-full">
                <TabsList className="grid w-full grid-cols-5 bg-white/10 backdrop-blur-sm">
                  <TabsTrigger value="profile" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                    <Store className="h-4 w-4 mr-1" />
                    {t('nav.profile')}
                  </TabsTrigger>
                  <TabsTrigger value="business" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                    <Settings className="h-4 w-4 mr-1" />
                    {t('nav.business')}
                  </TabsTrigger>
                  <TabsTrigger value="notifications" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                    <Bell className="h-4 w-4 mr-1" />
                    {t('nav.notifications')}
                  </TabsTrigger>
                  <TabsTrigger value="security" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                    <Shield className="h-4 w-4 mr-1" />
                    {t('nav.security')}
                  </TabsTrigger>
                  <TabsTrigger value="system" className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white font-bold">
                    <Database className="h-4 w-4 mr-1" />
                    {t('nav.system')}
                  </TabsTrigger>
                </TabsList>

                {/* Profile Settings with High Contrast */}
                <TabsContent value="profile" className="space-y-4">
                  <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#1A1A1A]">{t('nav.profile')} Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-20 w-20 border-2 border-gray-300">
                          <AvatarImage src="/placeholder-avatar.jpg" />
                          <AvatarFallback className="bg-[#00BFFF] text-white text-2xl font-bold">
                            {businessSettings.businessName?.charAt(0) || 'B'}
                          </AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
                          >
                            <Camera className="h-4 w-4 mr-2 text-[#00BFFF]" />
                            {t('profile.changePhoto')}
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
                          >
                            <Upload className="h-4 w-4 mr-2 text-[#00BFFF]" />
                            Upload Logo
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">Business Name</Label>
                          <Input
                            value={businessSettings.businessName}
                            onChange={(e) => setBusinessSettings({...businessSettings, businessName: e.target.value})}
                            className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">{t('profile.email')}</Label>
                          <Input
                            value={businessSettings.email}
                            onChange={(e) => setBusinessSettings({...businessSettings, email: e.target.value})}
                            className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">{t('profile.phone')}</Label>
                          <Input
                            value={businessSettings.phone}
                            onChange={(e) => setBusinessSettings({...businessSettings, phone: e.target.value})}
                            className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">Website</Label>
                          <Input
                            value={businessSettings.website}
                            onChange={(e) => setBusinessSettings({...businessSettings, website: e.target.value})}
                            className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label className="font-bold text-[#1A1A1A]">Address</Label>
                        <Textarea
                          value={businessSettings.address}
                          onChange={(e) => setBusinessSettings({...businessSettings, address: e.target.value})}
                          className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label className="font-bold text-[#1A1A1A]">Business Description</Label>
                        <Textarea
                          value={businessSettings.description}
                          onChange={(e) => setBusinessSettings({...businessSettings, description: e.target.value})}
                          className="bg-white border-gray-300 text-[#1A1A1A] font-medium"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Business Settings with Language Toggle */}
                <TabsContent value="business" className="space-y-4">
                  <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#1A1A1A]">Business Configuration</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">{t('settings.currency')}</Label>
                          <Select value={businessSettings.currency} onValueChange={(value) => setBusinessSettings({...businessSettings, currency: value})}>
                            <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="SAR">Saudi Riyal (SAR)</SelectItem>
                              <SelectItem value="USD">US Dollar (USD)</SelectItem>
                              <SelectItem value="EUR">Euro (EUR)</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label className="font-bold text-[#1A1A1A]">{t('settings.language')}</Label>
                          <Select value={businessSettings.language} onValueChange={handleLanguageChange}>
                            <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="en">{t('settings.english')}</SelectItem>
                              <SelectItem value="ar">{t('settings.arabic')}</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.autoReceipts')}</Label>
                            <p className="text-sm text-[#555555] font-medium">Automatically generate receipts for payments</p>
                          </div>
                          <Switch
                            checked={businessSettings.autoReceipts}
                            onCheckedChange={(checked) => setBusinessSettings({...businessSettings, autoReceipts: checked})}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Other settings tabs remain the same but with translations */}
                <TabsContent value="notifications" className="space-y-4">
                  <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#1A1A1A]">{t('settings.notifications')} Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.pushNotifications')}</Label>
                          <p className="text-sm text-[#555555] font-medium">Receive notifications for new payments</p>
                        </div>
                        <Switch
                          checked={businessSettings.notifications}
                          onCheckedChange={(checked) => setBusinessSettings({...businessSettings, notifications: checked})}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.emailNotifications')}</Label>
                          <p className="text-sm text-[#555555] font-medium">Receive daily summaries via email</p>
                        </div>
                        <Switch
                          checked={businessSettings.emailNotifications}
                          onCheckedChange={(checked) => setBusinessSettings({...businessSettings, emailNotifications: checked})}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.smsNotifications')}</Label>
                          <p className="text-sm text-[#555555] font-medium">Receive critical alerts via SMS</p>
                        </div>
                        <Switch
                          checked={businessSettings.smsNotifications}
                          onCheckedChange={(checked) => setBusinessSettings({...businessSettings, smsNotifications: checked})}
                        />
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <Label className="font-bold text-[#1A1A1A] text-base">{t('settings.soundEffects')}</Label>
                          <p className="text-sm text-[#555555] font-medium">Play sounds for payment confirmations</p>
                        </div>
                        <Switch
                          checked={businessSettings.soundEffects}
                          onCheckedChange={(checked) => setBusinessSettings({...businessSettings, soundEffects: checked})}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="security" className="space-y-4">
                  <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#1A1A1A]">Security & Privacy</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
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
                        <span>Data Export</span>
                      </Button>
                      
                      <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                        <AlertCircle className="h-5 w-5 mr-3 text-[#00BFFF]" />
                        <span>Privacy Settings</span>
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="system" className="space-y-4">
                  <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#1A1A1A]">System Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label className="font-bold text-[#1A1A1A]">{t('settings.theme')}</Label>
                        <Select value={businessSettings.theme} onValueChange={(value) => setBusinessSettings({...businessSettings, theme: value})}>
                          <SelectTrigger className="bg-white border-gray-300 text-[#1A1A1A] font-medium">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="default">{t('settings.default')}</SelectItem>
                            <SelectItem value="dark">{t('settings.darkMode')}</SelectItem>
                            <SelectItem value="light">{t('settings.lightMode')}</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-4 pt-4">
                        <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                          <Download className="h-5 w-5 mr-3 text-[#00BFFF]" />
                          <span>Backup Data</span>
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                          <Upload className="h-5 w-5 mr-3 text-[#00BFFF]" />
                          <span>Restore Data</span>
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold">
                          <Wifi className="h-5 w-5 mr-3 text-[#00BFFF]" />
                          <span>Network Settings</span>
                        </Button>
                        
                        <Button variant="outline" className="w-full justify-start border-red-300/80 text-red-700 hover:bg-red-50 font-bold">
                          <AlertCircle className="h-5 w-5 mr-3" />
                          <span>Reset All Settings</span>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </TabsContent>
          </Tabs>
        </div>

        {/* Notifications Modal with High Contrast */}
        <Dialog open={showNotifications} onOpenChange={setShowNotifications}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-md backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <Bell className="h-6 w-6 text-[#00BFFF]" />
                <span>{t('nav.notifications')}</span>
              </DialogTitle>
              <DialogDescription className="text-[#555555] font-medium">
                View and manage your business notifications and alerts.
              </DialogDescription>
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

        {/* All Transactions Modal */}
        <Dialog open={showAllTransactions} onOpenChange={setShowAllTransactions}>
          <DialogContent className="bg-white/98 border-gray-300 text-[#1A1A1A] max-w-4xl backdrop-blur-sm">
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
                <Bell className="h-6 w-6 text-[#00BFFF]" />
                <span>All Transactions</span>
              </DialogTitle>
            </DialogHeader>
            <ScrollArea className="max-h-96">
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-[#00BFFF]/20 rounded-full flex items-center justify-center">
                        <Bell className="h-5 w-5 text-[#00BFFF]" />
                      </div>
                      <div>
                        <p className="font-bold text-base text-[#1A1A1A]">{transaction.customerName}</p>
                        <p className="text-sm text-[#555555] font-medium">{transaction.description}</p>
                        <p className="text-xs text-[#777777] font-medium">
                          {new Date(transaction.timestamp).toLocaleString()} • {transaction.location}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-base text-[#1A1A1A]">{formatCurrency(transaction.amount, stats?.currency || 'SAR')}</p>
                      <span className={`px-2 py-1 rounded text-xs font-bold ${getStatusColor(transaction.status)}`}>
                        {t(`status.${transaction.status}`)}
                      </span>
                      <p className="text-xs text-[#777777] mt-1 font-medium">{transaction.paymentMethod}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}