import { User } from '@supabase/supabase-js'

export interface BusinessDashboardProps {
  user: User
  onLogout: () => void
}

export interface BusinessStats {
  totalRevenue: number
  todayRevenue: number
  totalTransactions: number
  todayTransactions: number
  activeCustomers: number
  averageOrder: number
  currency: string
  weeklyGrowth: number
  monthlyGrowth: number
  peakHours: string
  topPaymentMethod: string
}

export interface Transaction {
  id: string
  amount: number
  customerName: string
  paymentMethod: string
  timestamp: string
  status: 'completed' | 'pending' | 'failed'
  location?: string
  description?: string
}

export interface Notification {
  id: string
  title: string
  message: string
  timestamp: string
  read: boolean
  type: 'payment' | 'system' | 'alert'
}

export interface BusinessSettings {
  businessName: string
  email: string
  phone: string
  address: string
  website: string
  description: string
  language: string
  currency: string
  notifications: boolean
  emailNotifications: boolean
  smsNotifications: boolean
  autoReceipts: boolean
  soundEffects: boolean
  theme: string
}

export interface QRCodeData {
  type: string
  businessId: string
  businessName: string
  amount: number
  currency: string
  description: string
  timestamp: number
}

export interface PaymentLinkData {
  businessId: string
  amount: number
  description: string
  timestamp: number
}