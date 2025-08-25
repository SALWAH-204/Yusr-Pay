import React, { createContext, useContext, useState, useEffect } from 'react'

export type Language = 'en' | 'ar'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translation dictionary
const translations = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.overview': 'Overview',
    'nav.analytics': 'Analytics',
    'nav.tools': 'Tools',
    'nav.settings': 'Settings',
    'nav.profile': 'Profile',
    'nav.business': 'Business',
    'nav.notifications': 'Notifications',
    'nav.security': 'Security',
    'nav.system': 'System',
    
    // Common
    'common.welcome': 'Welcome',
    'common.loading': 'Loading',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.delete': 'Delete',
    'common.edit': 'Edit',
    'common.add': 'Add',
    'common.close': 'Close',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.export': 'Export',
    'common.print': 'Print',
    'common.copy': 'Copy',
    'common.share': 'Share',
    'common.download': 'Download',
    
    // Wallet
    'wallet.balance': 'Balance',
    'wallet.available': 'Available Balance',
    'wallet.pending': 'Pending',
    'wallet.currency': 'SAR',
    'wallet.addMoney': 'Add Money',
    'wallet.withdraw': 'Withdraw',
    'wallet.transfer': 'Transfer',
    'wallet.history': 'History',
    
    // Business Dashboard
    'business.totalRevenue': 'Total Revenue',
    'business.todayRevenue': "Today's Revenue",
    'business.totalTransactions': 'Total Transactions',
    'business.activeCustomers': 'Active Customers',
    'business.generateQR': 'Generate QR Code',
    'business.paymentLink': 'Payment Link',
    'business.reports': 'Reports',
    'business.dailyReport': 'Daily Report',
    'business.weeklyReport': 'Weekly Report',
    'business.monthlyReport': 'Monthly Report',
    'business.recentTransactions': 'Recent Transactions',
    'business.todayPerformance': "Today's Performance",
    'business.locationAnalytics': 'Location Analytics',
    'business.peakHours': 'Peak Hours',
    'business.growthMetrics': 'Growth Metrics',
    'business.weeklyGrowth': 'Weekly Growth',
    'business.monthlyGrowth': 'Monthly Growth',
    'business.newCustomers': 'New Customers',
    'business.customerRetention': 'Customer Retention',
    
    // Profile
    'profile.name': 'Name',
    'profile.email': 'Email',
    'profile.phone': 'Phone',
    'profile.language': 'Language',
    'profile.location': 'Location',
    'profile.changePhoto': 'Change Photo',
    'profile.editProfile': 'Edit Profile',
    'profile.saveChanges': 'Save Changes',
    
    // Settings
    'settings.language': 'Language',
    'settings.english': 'English',
    'settings.arabic': 'Arabic',
    'settings.currency': 'Currency',
    'settings.notifications': 'Notifications',
    'settings.emailNotifications': 'Email Notifications',
    'settings.smsNotifications': 'SMS Notifications',
    'settings.pushNotifications': 'Push Notifications',
    'settings.soundEffects': 'Sound Effects',
    'settings.autoReceipts': 'Auto Receipts',
    'settings.theme': 'App Theme',
    'settings.default': 'Default',
    'settings.darkMode': 'Dark Mode',
    'settings.lightMode': 'Light Mode',
    'settings.locationSettings': 'Location Settings',
    'settings.accountSettings': 'Account Settings',
    
    // Intro
    'intro.welcome': 'Welcome to Yusr Pay',
    'intro.subtitle': 'Your trusted gateway to smarter payments',
    'intro.speaking': 'Speaking...',
    
    // Actions
    'actions.quickActions': 'Quick Actions',
    'actions.advancedFeatures': 'Advanced Features',
    'actions.nearbyShops': 'Nearby Shops',
    'actions.support': 'Support',
    'actions.myBookings': 'My Bookings',
    'actions.myQRCode': 'My QR Code',
    
    // Locations - Fixed spellings
    'makkah': 'Makkah',
    'madinah': 'Madinah',
    'mina': 'Mina',
    'arafat': 'Arafat',
    'muzdalifah': 'Muzdalifah',
    'servicesAvailable': 'services available',
    
    // Status
    'status.completed': 'Completed',
    'status.pending': 'Pending',
    'status.failed': 'Failed',
    'status.active': 'Active',
    'status.inactive': 'Inactive',
    
    // Time
    'time.today': 'Today',
    'time.yesterday': 'Yesterday',
    'time.thisWeek': 'This Week',
    'time.lastWeek': 'Last Week',
    'time.thisMonth': 'This Month',
    'time.last24Hours': 'Last 24 hours',
    'time.last7Days': 'Last 7 days',
    'time.last30Days': 'Last 30 days',
  },
  ar: {
    // Navigation
    'nav.dashboard': 'لوحة التحكم',
    'nav.overview': 'نظرة عامة',
    'nav.analytics': 'التحليلات',
    'nav.tools': 'الأدوات',
    'nav.settings': 'الإعدادات',
    'nav.profile': 'الملف الشخصي',
    'nav.business': 'الأعمال',
    'nav.notifications': 'الإشعارات',
    'nav.security': 'الأمان',
    'nav.system': 'النظام',
    
    // Common
    'common.welcome': 'مرحباً',
    'common.loading': 'جاري التحميل',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.delete': 'حذف',
    'common.edit': 'تعديل',
    'common.add': 'إضافة',
    'common.close': 'إغلاق',
    'common.search': 'بحث',
    'common.filter': 'تصفية',
    'common.export': 'تصدير',
    'common.print': 'طباعة',
    'common.copy': 'نسخ',
    'common.share': 'مشاركة',
    'common.download': 'تحميل',
    
    // Wallet
    'wallet.balance': 'الرصيد',
    'wallet.available': 'الرصيد المتاح',
    'wallet.pending': 'معلق',
    'wallet.currency': 'ريال',
    'wallet.addMoney': 'إضافة أموال',
    'wallet.withdraw': 'سحب',
    'wallet.transfer': 'تحويل',
    'wallet.history': 'السجل',
    
    // Business Dashboard
    'business.totalRevenue': 'إجمالي الإيرادات',
    'business.todayRevenue': 'إيرادات اليوم',
    'business.totalTransactions': 'إجمالي المعاملات',
    'business.activeCustomers': 'العملاء النشطون',
    'business.generateQR': 'إنشاء رمز QR',
    'business.paymentLink': 'رابط الدفع',
    'business.reports': 'التقارير',
    'business.dailyReport': 'تقرير يومي',
    'business.weeklyReport': 'تقرير أسبوعي',
    'business.monthlyReport': 'تقرير شهري',
    'business.recentTransactions': 'المعاملات الأخيرة',
    'business.todayPerformance': 'أداء اليوم',
    'business.locationAnalytics': 'تحليل المواقع',
    'business.peakHours': 'ساعات الذروة',
    'business.growthMetrics': 'مؤشرات النمو',
    'business.weeklyGrowth': 'النمو الأسبوعي',
    'business.monthlyGrowth': 'النمو الشهري',
    'business.newCustomers': 'عملاء جدد',
    'business.customerRetention': 'الاحتفاظ بالعملاء',
    
    // Profile
    'profile.name': 'الاسم',
    'profile.email': 'البريد الإلكتروني',
    'profile.phone': 'الهاتف',
    'profile.language': 'اللغة',
    'profile.location': 'الموقع',
    'profile.changePhoto': 'تغيير الصورة',
    'profile.editProfile': 'تعديل الملف الشخصي',
    'profile.saveChanges': 'حفظ التغييرات',
    
    // Settings
    'settings.language': 'اللغة',
    'settings.english': 'الإنجليزية',
    'settings.arabic': 'العربية',
    'settings.currency': 'العملة',
    'settings.notifications': 'الإشعارات',
    'settings.emailNotifications': 'إشعارات البريد الإلكتروني',
    'settings.smsNotifications': 'إشعارات الرسائل النصية',
    'settings.pushNotifications': 'الإشعارات المنبثقة',
    'settings.soundEffects': 'المؤثرات الصوتية',
    'settings.autoReceipts': 'الإيصالات التلقائية',
    'settings.theme': 'مظهر التطبيق',
    'settings.default': 'افتراضي',
    'settings.darkMode': 'الوضع المظلم',
    'settings.lightMode': 'الوضع الفاتح',
    'settings.locationSettings': 'إعدادات الموقع',
    'settings.accountSettings': 'إعدادات الحساب',
    
    // Intro
    'intro.welcome': 'مرحباً بك في يُسر باي',
    'intro.subtitle': 'بوابتك الموثوقة للمدفوعات الذكية',
    'intro.speaking': 'يتحدث...',
    
    // Actions
    'actions.quickActions': 'الإجراءات السريعة',
    'actions.advancedFeatures': 'الميزات المتقدمة',
    'actions.nearbyShops': 'المتاجر القريبة',
    'actions.support': 'الدعم',
    'actions.myBookings': 'حجوزاتي',
    'actions.myQRCode': 'رمز QR الخاص بي',
    
    // Locations - Fixed spellings
    'makkah': 'مكة المكرمة',
    'madinah': 'المدينة المنورة',
    'mina': 'منى',
    'arafat': 'عرفات',
    'muzdalifah': 'مزدلفة',
    'servicesAvailable': 'خدمة متاحة',
    
    // Status
    'status.completed': 'مكتمل',
    'status.pending': 'معلق',
    'status.failed': 'فشل',
    'status.active': 'نشط',
    'status.inactive': 'غير نشط',
    
    // Time
    'time.today': 'اليوم',
    'time.yesterday': 'أمس',
    'time.thisWeek': 'هذا الأسبوع',
    'time.lastWeek': 'الأسبوع الماضي',
    'time.thisMonth': 'هذا الشهر',
    'time.last24Hours': 'آخر 24 ساعة',
    'time.last7Days': 'آخر 7 أيام',
    'time.last30Days': 'آخر 30 يوماً',
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Get from localStorage or default to 'en'
    const saved = localStorage.getItem('yusrpay_language')
    return (saved as Language) || 'en'
  })

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('yusrpay_language', lang)
    
    // Apply RTL to document
    if (lang === 'ar') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'ar'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = 'en'
    }
  }

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key
  }

  const isRTL = language === 'ar'

  // Apply direction on mount
  useEffect(() => {
    if (language === 'ar') {
      document.documentElement.dir = 'rtl'
      document.documentElement.lang = 'ar'
    } else {
      document.documentElement.dir = 'ltr'
      document.documentElement.lang = 'en'
    }
  }, [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}