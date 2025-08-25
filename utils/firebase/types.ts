import { Timestamp } from 'firebase/firestore'

export interface FirestoreUser {
  id: string
  email: string
  name: string
  phone?: string
  userType: 'pilgrim' | 'business' | 'admin'
  walletId: string
  createdAt: Timestamp
  updatedAt: Timestamp
  isActive: boolean
  fcmToken?: string
  preferences: {
    notifications: boolean
    language: 'en' | 'ar'
    currency: string
  }
}

export interface FirestoreTransaction {
  id: string
  userId: string
  type: 'deposit' | 'withdraw' | 'transfer' | 'payment' | 'refund'
  amount: number
  currency: string
  description: string
  merchantName?: string
  merchantId?: string
  recipientId?: string
  status: 'pending' | 'completed' | 'failed' | 'cancelled'
  paymentMethod: string
  location?: string
  metadata?: Record<string, any>
  createdAt: Timestamp
  updatedAt: Timestamp
}

export interface FirestoreNotification {
  id: string
  userId: string
  title: string
  body: string
  type: 'transaction' | 'security' | 'promotional' | 'system'
  data?: Record<string, any>
  isRead: boolean
  createdAt: Timestamp
}

export interface FirestoreGroup {
  id: string
  name: string
  leaderId: string
  type: 'hajj' | 'umrah'
  members: string[]
  status: 'registered' | 'approved' | 'active' | 'completed' | 'cancelled'
  arrivalDate: Timestamp
  departureDate: Timestamp
  accommodation: string
  metadata: Record<string, any>
  createdAt: Timestamp
  updatedAt: Timestamp
}