import { SystemStats, UserAccount, SystemAlert } from './types'

export const MOCK_SYSTEM_STATS: SystemStats = {
  totalUsers: 15420,
  activePilgrims: 12580,
  registeredBusinesses: 2840,
  totalTransactions: 89750,
  totalVolume: 3250000,
  dailyActiveUsers: 8920,
  flaggedAccounts: 12,
  supportTickets: 23
}

export const MOCK_USERS: UserAccount[] = [
  {
    id: '1',
    name: 'Ahmad Al-Rashid',
    type: 'pilgrim',
    email: 'ahmad@example.com',
    status: 'active',
    registrationDate: '2024-01-15',
    lastActive: '2 hours ago',
    transactionCount: 45,
    flagCount: 0
  },
  {
    id: '2',
    name: 'Mecca Food Services',
    type: 'business',
    email: 'info@meccafood.com',
    status: 'flagged',
    registrationDate: '2024-01-10',
    lastActive: '1 day ago',
    transactionCount: 234,
    flagCount: 3
  },
  {
    id: '3',
    name: 'Fatima Hassan',
    type: 'pilgrim',
    email: 'fatima@example.com',
    status: 'active',
    registrationDate: '2024-01-20',
    lastActive: '30 minutes ago',
    transactionCount: 12,
    flagCount: 0
  },
  {
    id: '4',
    name: 'Medina Transport Co.',
    type: 'business',
    email: 'contact@medinatransport.com',
    status: 'suspended',
    registrationDate: '2024-01-05',
    lastActive: '3 days ago',
    transactionCount: 567,
    flagCount: 5
  }
]

export const MOCK_ALERTS: SystemAlert[] = [
  {
    id: '1',
    type: 'warning',
    message: 'Unusual transaction pattern detected in Business Account #12345',
    timestamp: '2 hours ago'
  },
  {
    id: '2',
    type: 'info',
    message: 'System maintenance scheduled for tonight 2:00 AM - 4:00 AM',
    timestamp: '4 hours ago'
  },
  {
    id: '3',
    type: 'error',
    message: 'Payment gateway timeout reported by 3 businesses',
    timestamp: '5 hours ago'
  }
]