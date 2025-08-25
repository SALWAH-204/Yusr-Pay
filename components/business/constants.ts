export const MOCK_BUSINESS_STATS = {
  totalRevenue: 45280.50,
  todayRevenue: 1250.75,
  totalTransactions: 2847,
  todayTransactions: 23,
  activeCustomers: 1429,
  averageOrder: 85.50,
  currency: 'SAR',
  weeklyGrowth: 15.3,
  monthlyGrowth: 8.7,
  peakHours: '2:00 PM - 4:00 PM',
  topPaymentMethod: 'YusrPay Wallet'
}

export const MOCK_TRANSACTIONS = [
  {
    id: '1',
    amount: 125.00,
    customerName: 'Ahmad Mohammed',
    paymentMethod: 'YusrPay',
    timestamp: '2024-01-15T14:30:00Z',
    status: 'completed' as const,
    location: 'Mecca',
    description: 'Food purchase'
  },
  {
    id: '2',
    amount: 85.50,
    customerName: 'Fatima Al-Zahra',
    paymentMethod: 'YusrPay',
    timestamp: '2024-01-15T13:45:00Z',
    status: 'completed' as const,
    location: 'Madinah',
    description: 'Transportation'
  },
  {
    id: '3',
    amount: 200.00,
    customerName: 'Omar Hassan',
    paymentMethod: 'YusrPay',
    timestamp: '2024-01-15T12:15:00Z',
    status: 'pending' as const,
    location: 'Mecca',
    description: 'Hotel booking'
  },
  {
    id: '4',
    amount: 75.25,
    customerName: 'Aisha Ibrahim',
    paymentMethod: 'YusrPay',
    timestamp: '2024-01-15T11:30:00Z',
    status: 'completed' as const,
    location: 'Mecca',
    description: 'Shopping'
  },
  {
    id: '5',
    amount: 150.00,
    customerName: 'Mohammed Ali',
    paymentMethod: 'YusrPay',
    timestamp: '2024-01-15T10:20:00Z',
    status: 'failed' as const,
    location: 'Madinah',
    description: 'Service payment'
  }
]

export const MOCK_NOTIFICATIONS = [
  {
    id: '1',
    title: 'New Payment Received',
    message: 'Payment of 125.00 SAR from Ahmad Mohammed',
    timestamp: '2024-01-15T14:30:00Z',
    read: false,
    type: 'payment' as const
  },
  {
    id: '2',
    title: 'System Update',
    message: 'New features available in your dashboard',
    timestamp: '2024-01-15T10:00:00Z',
    read: false,
    type: 'system' as const
  },
  {
    id: '3',
    title: 'Payment Alert',
    message: 'Failed payment attempt detected',
    timestamp: '2024-01-15T09:15:00Z',
    read: true,
    type: 'alert' as const
  }
]

export const DEFAULT_BUSINESS_SETTINGS = {
  language: 'en',
  currency: 'SAR',
  notifications: true,
  emailNotifications: true,
  smsNotifications: false,
  autoReceipts: true,
  soundEffects: true,
  theme: 'default'
}