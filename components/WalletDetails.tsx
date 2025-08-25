import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { 
  X, 
  Wallet, 
  Eye, 
  EyeOff, 
  TrendingUp, 
  TrendingDown, 
  ArrowUpRight, 
  ArrowDownRight,
  Calendar,
  Filter,
  Download,
  Settings,
  CreditCard,
  Shield,
  Clock,
  RefreshCw
} from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select'
import { Input } from './ui/input'
import { Label } from './ui/label'
import { Switch } from './ui/switch'
import { Progress } from './ui/progress'
import { supabase } from '../utils/supabase/client'
import { projectId } from '../utils/supabase/info'

interface WalletDetailsProps {
  user: User
  onClose: () => void
}

interface Transaction {
  id: string
  type: 'deposit' | 'withdraw' | 'transfer_in' | 'transfer_out' | 'payment' | 'refund'
  amount: number
  currency: string
  description: string
  date: string
  status: 'completed' | 'pending' | 'failed'
  category: string
  merchantName?: string
  location?: string
  fee?: number
}

interface WalletStats {
  totalBalance: number
  availableBalance: number
  pendingBalance: number
  currency: string
  monthlySpending: number
  monthlyIncome: number
  transactionCount: number
  lastUpdated: string
}

export function WalletDetails({ user, onClose }: WalletDetailsProps) {
  const [walletStats, setWalletStats] = useState<WalletStats | null>(null)
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [showBalance, setShowBalance] = useState(true)
  const [filterType, setFilterType] = useState<string>('all')
  const [filterPeriod, setFilterPeriod] = useState<string>('30days')
  const [refreshing, setRefreshing] = useState(false)

  // Wallet settings
  const [notifications, setNotifications] = useState(true)
  const [autoSave, setAutoSave] = useState(false)
  const [spendingLimit, setSpendingLimit] = useState('5000')
  const [biometricAuth, setBiometricAuth] = useState(true)

  useEffect(() => {
    fetchWalletData()
  }, [user, filterType, filterPeriod])

  const fetchWalletData = async () => {
    try {
      setLoading(true)
      const { data: { session } } = await supabase.auth.getSession()
      const accessToken = session?.access_token

      // Fetch wallet statistics
      const statsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/${user.id}/stats`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      )

      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        setWalletStats(statsData)
      }

      // Fetch transactions
      const transactionsResponse = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/${user.id}/transactions?type=${filterType}&period=${filterPeriod}`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`
          }
        }
      )

      if (transactionsResponse.ok) {
        const transactionsData = await transactionsResponse.json()
        setTransactions(transactionsData)
      } else {
        // Mock data for demo
        setWalletStats({
          totalBalance: 2450.75,
          availableBalance: 2400.75,
          pendingBalance: 50.00,
          currency: 'SAR',
          monthlySpending: 1250.30,
          monthlyIncome: 3200.00,
          transactionCount: 47,
          lastUpdated: new Date().toISOString()
        })

        setTransactions([
          {
            id: '1',
            type: 'payment',
            amount: -85.50,
            currency: 'SAR',
            description: 'Al-Baik Restaurant',
            date: '2024-01-15T14:30:00Z',
            status: 'completed',
            category: 'Food & Dining',
            merchantName: 'Al-Baik',
            location: 'Mecca, Saudi Arabia',
            fee: 0
          },
          {
            id: '2',
            type: 'transfer_in',
            amount: 500.00,
            currency: 'SAR',
            description: 'Transfer from Ahmad Mohammed',
            date: '2024-01-15T10:15:00Z',
            status: 'completed',
            category: 'Transfer',
            fee: 0
          },
          {
            id: '3',
            type: 'deposit',
            amount: 1000.00,
            currency: 'SAR',
            description: 'ATM Deposit - Alinma Bank',
            date: '2024-01-14T16:45:00Z',
            status: 'completed',
            category: 'Deposit',
            location: 'Mecca, Saudi Arabia',
            fee: 0
          },
          {
            id: '4',
            type: 'payment',
            amount: -150.00,
            currency: 'SAR',
            description: 'Makkah Hilton Hotel',
            date: '2024-01-14T09:20:00Z',
            status: 'completed',
            category: 'Accommodation',
            merchantName: 'Makkah Hilton',
            location: 'Mecca, Saudi Arabia',
            fee: 2.50
          },
          {
            id: '5',
            type: 'withdraw',
            amount: -200.00,
            currency: 'SAR',
            description: 'ATM Withdrawal',
            date: '2024-01-13T20:30:00Z',
            status: 'completed',
            category: 'Withdrawal',
            location: 'Mecca, Saudi Arabia',
            fee: 2.00
          }
        ])
      }
    } catch (error) {
      console.error('Failed to fetch wallet data:', error)
    } finally {
      setLoading(false)
    }
  }

  const refreshWalletData = async () => {
    setRefreshing(true)
    await fetchWalletData()
    setRefreshing(false)
  }

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'transfer_in':
      case 'refund':
        return <ArrowDownRight className="h-4 w-4 text-green-600" />
      case 'withdraw':
      case 'transfer_out':
      case 'payment':
        return <ArrowUpRight className="h-4 w-4 text-red-600" />
      default:
        return <RefreshCw className="h-4 w-4 text-gray-600" />
    }
  }

  const getTransactionColor = (type: string) => {
    switch (type) {
      case 'deposit':
      case 'transfer_in':
      case 'refund':
        return 'text-green-600'
      case 'withdraw':
      case 'transfer_out':
      case 'payment':
        return 'text-red-600'
      default:
        return 'text-gray-600'
    }
  }

  const formatCurrency = (amount: number, currency: string) => {
    return new Intl.NumberFormat('en-SA', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2
    }).format(amount)
  }

  const exportTransactions = () => {
    const csvContent = transactions.map(t => 
      `${t.date},${t.type},${t.amount},${t.currency},${t.description},${t.status}`
    ).join('\n')
    
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `wallet_transactions_${new Date().toISOString().split('T')[0]}.csv`
    a.click()
  }

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <Card className="w-full max-w-md mx-4 bg-white">
          <CardContent className="p-8 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-[#00BFFF] border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>Loading wallet details...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl bg-white max-h-[90vh] overflow-y-auto">
        <CardHeader className="bg-gradient-to-r from-[#00BFFF] to-[#008080] text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Wallet className="h-6 w-6" />
              <CardTitle>Wallet Details</CardTitle>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={refreshWalletData}
                disabled={refreshing}
                className="text-white hover:bg-white/10"
              >
                <RefreshCw className={`h-5 w-5 ${refreshing ? 'animate-spin' : ''}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              {/* Balance Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-blue-600">Total Balance</p>
                        <p className="text-2xl font-bold text-blue-900">
                          {showBalance ? formatCurrency(walletStats?.totalBalance || 0, walletStats?.currency || 'SAR') : '••••••'}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowBalance(!showBalance)}
                        className="text-blue-600 hover:bg-blue-200"
                      >
                        {showBalance ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-green-600">Available</p>
                        <p className="text-2xl font-bold text-green-900">
                          {showBalance ? formatCurrency(walletStats?.availableBalance || 0, walletStats?.currency || 'SAR') : '••••••'}
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-yellow-600">Pending</p>
                        <p className="text-2xl font-bold text-yellow-900">
                          {showBalance ? formatCurrency(walletStats?.pendingBalance || 0, walletStats?.currency || 'SAR') : '••••••'}
                        </p>
                      </div>
                      <Clock className="h-8 w-8 text-yellow-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Monthly Summary</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Income</span>
                        <span className="font-medium text-green-600">
                          +{formatCurrency(walletStats?.monthlyIncome || 0, walletStats?.currency || 'SAR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Spending</span>
                        <span className="font-medium text-red-600">
                          -{formatCurrency(walletStats?.monthlySpending || 0, walletStats?.currency || 'SAR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Net</span>
                        <span className="font-medium text-gray-900">
                          {formatCurrency((walletStats?.monthlyIncome || 0) - (walletStats?.monthlySpending || 0), walletStats?.currency || 'SAR')}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Spending Limit</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Used this month</span>
                        <span className="font-medium">{formatCurrency(walletStats?.monthlySpending || 0, walletStats?.currency || 'SAR')}</span>
                      </div>
                      <Progress value={((walletStats?.monthlySpending || 0) / parseInt(spendingLimit)) * 100} className="h-2" />
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">Limit: {formatCurrency(parseInt(spendingLimit), walletStats?.currency || 'SAR')}</span>
                        <span className="text-gray-500">
                          {(((walletStats?.monthlySpending || 0) / parseInt(spendingLimit)) * 100).toFixed(1)}% used
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Transactions */}
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-gray-900">Recent Transactions</h3>
                    <Button variant="outline" size="sm">
                      View All
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {transactions.slice(0, 5).map((transaction) => (
                      <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          {getTransactionIcon(transaction.type)}
                          <div>
                            <p className="font-medium text-gray-900">{transaction.description}</p>
                            <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                            {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount, transaction.currency)}
                          </p>
                          <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Transactions Tab */}
            <TabsContent value="transactions" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-medium text-gray-900">Transaction History</h3>
                <div className="flex items-center space-x-2">
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="deposit">Deposits</SelectItem>
                      <SelectItem value="withdraw">Withdrawals</SelectItem>
                      <SelectItem value="transfer">Transfers</SelectItem>
                      <SelectItem value="payment">Payments</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Select value={filterPeriod} onValueChange={setFilterPeriod}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">Last 7 days</SelectItem>
                      <SelectItem value="30days">Last 30 days</SelectItem>
                      <SelectItem value="90days">Last 90 days</SelectItem>
                      <SelectItem value="year">This year</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Button variant="outline" onClick={exportTransactions}>
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                </div>
              </div>

              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-gray-200">
                    {transactions.map((transaction) => (
                      <div key={transaction.id} className="p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            {getTransactionIcon(transaction.type)}
                            <div>
                              <p className="font-medium text-gray-900">{transaction.description}</p>
                              <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <span>{new Date(transaction.date).toLocaleDateString()}</span>
                                <span>•</span>
                                <span>{transaction.category}</span>
                                {transaction.location && (
                                  <>
                                    <span>•</span>
                                    <span>{transaction.location}</span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${getTransactionColor(transaction.type)}`}>
                              {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount, transaction.currency)}
                            </p>
                            <div className="flex items-center space-x-2">
                              <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                                {transaction.status}
                              </Badge>
                              {transaction.fee && transaction.fee > 0 && (
                                <span className="text-xs text-gray-500">Fee: {formatCurrency(transaction.fee, transaction.currency)}</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Spending by Category</h3>
                    <div className="space-y-3">
                      {[
                        { category: 'Food & Dining', amount: 450, color: 'bg-red-500' },
                        { category: 'Transportation', amount: 320, color: 'bg-blue-500' },
                        { category: 'Shopping', amount: 280, color: 'bg-green-500' },
                        { category: 'Accommodation', amount: 200, color: 'bg-yellow-500' }
                      ].map((item) => (
                        <div key={item.category} className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                            <span className="text-sm text-gray-600">{item.category}</span>
                          </div>
                          <span className="font-medium">{formatCurrency(item.amount, 'SAR')}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-4">
                    <h3 className="font-medium text-gray-900 mb-4">Monthly Trends</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Average Monthly Income</span>
                        <span className="font-medium text-green-600">
                          {formatCurrency(walletStats?.monthlyIncome || 0, walletStats?.currency || 'SAR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Average Monthly Spending</span>
                        <span className="font-medium text-red-600">
                          {formatCurrency(walletStats?.monthlySpending || 0, walletStats?.currency || 'SAR')}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Total Transactions</span>
                        <span className="font-medium">{walletStats?.transactionCount || 0}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Wallet Preferences</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="notifications">Transaction Notifications</Label>
                        <p className="text-sm text-gray-500">Get notified of all transactions</p>
                      </div>
                      <Switch
                        id="notifications"
                        checked={notifications}
                        onCheckedChange={setNotifications}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="autosave">Auto-Save</Label>
                        <p className="text-sm text-gray-500">Automatically save spare change</p>
                      </div>
                      <Switch
                        id="autosave"
                        checked={autoSave}
                        onCheckedChange={setAutoSave}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="spendingLimit">Monthly Spending Limit</Label>
                      <Input
                        id="spendingLimit"
                        type="number"
                        value={spendingLimit}
                        onChange={(e) => setSpendingLimit(e.target.value)}
                        placeholder="Enter limit in SAR"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Security Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="biometric">Biometric Authentication</Label>
                        <p className="text-sm text-gray-500">Use fingerprint or face recognition</p>
                      </div>
                      <Switch
                        id="biometric"
                        checked={biometricAuth}
                        onCheckedChange={setBiometricAuth}
                      />
                    </div>

                    <div className="space-y-2">
                      <Button variant="outline" className="w-full justify-start">
                        <CreditCard className="h-4 w-4 mr-2" />
                        Manage Cards
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Shield className="h-4 w-4 mr-2" />
                        Security Settings
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Settings className="h-4 w-4 mr-2" />
                        Privacy Controls
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}