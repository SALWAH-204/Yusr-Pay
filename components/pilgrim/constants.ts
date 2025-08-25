import { Plus, Minus, Send, History, CreditCard, TrendingUp, Smartphone, Users } from 'lucide-react'

export const QUICK_ACTIONS = [
  { id: 'add-money', label: 'Add Money', icon: Plus, color: 'bg-green-500' },
  { id: 'atm-deposit', label: 'ATM Deposit', icon: CreditCard, color: 'bg-blue-500' },
  { id: 'withdraw', label: 'Withdraw', icon: Minus, color: 'bg-orange-500' },
  { id: 'transfer', label: 'Transfer', icon: Send, color: 'bg-purple-500' }
]

export const ADVANCED_ACTIONS = [
  { id: 'wallet-details', label: 'Wallet Details', icon: TrendingUp, color: 'bg-indigo-500' },
  { id: 'contactless', label: 'Contactless Pay', icon: Smartphone, color: 'bg-pink-500' },
  { id: 'group-registration', label: 'Group Registration', icon: Users, color: 'bg-teal-500' },
  { id: 'history', label: 'History', icon: History, color: 'bg-gray-500' }
]

// Fixed location spellings - corrected Islamic names
export const LOCATION_SERVICES = [
  { location: 'Makkah', emoji: '🕋', services: ['Restaurants', 'Hotels', 'Transportation', 'Shopping'] },
  { location: 'Mina', emoji: '⛺', services: ['Food Vendors', 'Medical', 'Transportation', 'Supplies'] },
  { location: 'Muzdalifah', emoji: '🌙', services: ['Rest Areas', 'Prayer Facilities', 'Transportation'] },
  { location: 'Arafat', emoji: '🏔️', services: ['Food & Water', 'Medical', 'Prayer Facilities', 'Transportation'] },
  { location: 'Madinah', emoji: '🕌', services: ['Hotels', 'Restaurants', 'Tours', 'Shopping'] }
]

export const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'Payment Successful',
    message: 'Your payment of 50 SAR has been processed successfully',
    timestamp: '2024-01-15T14:30:00Z',
    read: false,
    type: 'payment' as const
  },
  {
    id: '2',
    title: 'Prayer Time Reminder',
    message: 'Maghrib prayer time is in 15 minutes',
    timestamp: '2024-01-15T17:30:00Z',
    read: false,
    type: 'system' as const
  },
  {
    id: '3',
    title: 'Wallet Alert',
    message: 'Your wallet balance is running low',
    timestamp: '2024-01-15T10:00:00Z',
    read: true,
    type: 'alert' as const
  }
]