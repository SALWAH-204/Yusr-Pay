import React from 'react'
import { TrendingUp, DollarSign, Receipt, Users, Eye, EyeOff } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { Button } from '../ui/button'
import { BusinessStats } from './types'
import { formatCurrency } from './utils'

interface StatsCardsProps {
  stats: BusinessStats
  showRevenue: boolean
  onToggleRevenue: () => void
}

export function StatsCards({ stats, showRevenue, onToggleRevenue }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm font-bold uppercase tracking-wide">Total Revenue</p>
              <p className="text-3xl font-bold text-white">
                {showRevenue ? formatCurrency(stats.totalRevenue, stats.currency) : '••••••'}
              </p>
              <p className="text-white text-sm font-bold mt-1">+{stats.monthlyGrowth}% this month</p>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-10 w-10 text-white" />
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleRevenue}
                className="text-white hover:bg-green-400/20"
              >
                {showRevenue ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm font-bold uppercase tracking-wide">Today's Revenue</p>
              <p className="text-3xl font-bold text-white">
                {showRevenue ? formatCurrency(stats.todayRevenue, stats.currency) : '••••••'}
              </p>
              <p className="text-white text-sm font-bold mt-1">{stats.todayTransactions} transactions</p>
            </div>
            <DollarSign className="h-10 w-10 text-white" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm font-bold uppercase tracking-wide">Total Transactions</p>
              <p className="text-3xl font-bold text-white">{stats.totalTransactions}</p>
              <p className="text-white text-sm font-bold mt-1">Avg: {formatCurrency(stats.averageOrder, stats.currency)}</p>
            </div>
            <Receipt className="h-10 w-10 text-white" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white text-sm font-bold uppercase tracking-wide">Active Customers</p>
              <p className="text-3xl font-bold text-white">{stats.activeCustomers}</p>
              <p className="text-white text-sm font-bold mt-1">Peak: {stats.peakHours}</p>
            </div>
            <Users className="h-10 w-10 text-white" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
