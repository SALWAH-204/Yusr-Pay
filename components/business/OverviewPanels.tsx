import React from 'react'
import { Activity, Receipt, MapPin, Clock, Target } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Progress } from '../ui/progress'
import { BusinessStats, Transaction } from './types'
import { formatCurrency, getStatusColor } from './utils'

interface OverviewPanelsProps {
  stats: BusinessStats
  transactions: Transaction[]
  onShowAllTransactions: () => void
}

export function OverviewPanels({ stats, transactions, onShowAllTransactions }: OverviewPanelsProps) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <Activity className="h-6 w-6 text-[#00BFFF]" />
              <span>Today's Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Transactions</span>
                <span className="font-bold text-lg text-[#00BFFF]">{stats.todayTransactions}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Average Order</span>
                <span className="font-bold text-lg text-[#00BFFF]">{formatCurrency(stats.averageOrder, stats.currency)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Revenue Progress</span>
                <span className="font-bold text-lg text-green-600">75%</span>
              </div>
              <Progress value={75} className="h-3" />
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Top Payment Method</span>
                <Badge className="bg-[#00BFFF] text-white font-bold">{stats.topPaymentMethod}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <Receipt className="h-6 w-6 text-[#00BFFF]" />
              <span>Recent Transactions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.slice(0, 3).map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-100 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#00BFFF]/20 rounded-full flex items-center justify-center">
                      <Receipt className="h-4 w-4 text-[#00BFFF]" />
                    </div>
                    <div>
                      <p className="font-bold text-base text-[#1A1A1A]">{transaction.customerName}</p>
                      <p className="text-sm text-[#555555] font-medium">{new Date(transaction.timestamp).toLocaleTimeString()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-base text-[#1A1A1A]">{formatCurrency(transaction.amount, stats.currency)}</p>
                    <Badge className={getStatusColor(transaction.status)} variant="secondary">
                      {transaction.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onShowAllTransactions}
              className="w-full mt-4 text-[#1A1A1A] border-gray-300 hover:bg-gray-100 font-bold"
            >
              View All Transactions
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <MapPin className="h-6 w-6 text-[#00BFFF]" />
              <span>Location Analytics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Mecca</span>
                <span className="font-bold text-lg text-[#00BFFF]">65%</span>
              </div>
              <Progress value={65} className="h-2" />
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Madinah</span>
                <span className="font-bold text-lg text-[#00BFFF]">25%</span>
              </div>
              <Progress value={25} className="h-2" />
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Other</span>
                <span className="font-bold text-lg text-[#00BFFF]">10%</span>
              </div>
              <Progress value={10} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <Clock className="h-6 w-6 text-[#00BFFF]" />
              <span>Peak Hours</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">10:00 - 12:00</span>
                <span className="font-bold text-lg text-[#00BFFF]">20%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">14:00 - 16:00</span>
                <span className="font-bold text-lg text-green-600">35%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">18:00 - 20:00</span>
                <span className="font-bold text-lg text-[#00BFFF]">25%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-xl font-bold text-[#1A1A1A]">
              <Target className="h-6 w-6 text-[#00BFFF]" />
              <span>Growth Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Weekly Growth</span>
                <span className="font-bold text-lg text-green-600">+{stats.weeklyGrowth}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Monthly Growth</span>
                <span className="font-bold text-lg text-green-600">+{stats.monthlyGrowth}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">New Customers</span>
                <span className="font-bold text-lg text-blue-600">+127</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#1A1A1A] font-bold text-base">Customer Retention</span>
                <span className="font-bold text-lg text-purple-600">89%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}