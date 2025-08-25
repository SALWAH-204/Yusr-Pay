import { User } from '@supabase/supabase-js'

export interface WalletData {
  balance: number
  currency: string
  status: string
}

export interface Notification {
  id: string
  title: string
  message: string
  timestamp: string
  read: boolean
  type: 'payment' | 'system' | 'alert'
}

export interface ProfileSettings {
  name: string
  email: string
  phone: string
  language: string
  currency: string
  notifications: boolean
  location: string
  profileImage: string
}

export interface PilgrimDashboardProps {
  user: User
  onLogout: () => void
}

export interface QuickAction {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  color: string
}

export interface LocationService {
  location: string
  emoji: string
  services: string[]
}