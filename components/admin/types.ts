export interface SystemStats {
  totalUsers: number
  activePilgrims: number
  registeredBusinesses: number
  totalTransactions: number
  totalVolume: number
  dailyActiveUsers: number
  flaggedAccounts: number
  supportTickets: number
}

export interface UserAccount {
  id: string
  name: string
  type: 'pilgrim' | 'business'
  email: string
  status: 'active' | 'suspended' | 'flagged'
  registrationDate: string
  lastActive: string
  transactionCount: number
  flagCount: number
}

export interface SystemAlert {
  id: string
  type: 'warning' | 'info' | 'error'
  message: string
  timestamp: string
}

export type UserAction = 'view' | 'suspend' | 'approve'