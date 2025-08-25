import React from 'react'
import { Activity, Target, Zap } from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { formatCurrency } from './utils'

interface StatsOverviewProps {
  showBalance: boolean
}

export function StatsOverview({ showBalance }: StatsOverviewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card className="bg-white/95 backdrop-blur-sm border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#1A1A1A] text-sm font-bold uppercase tracking-wide">Monthly Spending</p>
              <p className="text-3xl font-bold text-[#1A1A1A]">
                {showBalance ? formatCurrency(1250.50, 'SAR') : '••••••'}
              </p>
              <p className="text-green-600 text-sm font-bold mt-1">↓ 15% vs last month</p>
            </div>
            <Activity className="h-10 w-10 text-[#00BFFF]" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/95 backdrop-blur-sm border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#1A1A1A] text-sm font-bold uppercase tracking-wide">Transactions</p>
              <p className="text-3xl font-bold text-[#1A1A1A]">47</p>
              <p className="text-blue-600 text-sm font-bold mt-1">This month</p>
            </div>
            <Zap className="h-10 w-10 text-[#00BFFF]" />
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/95 backdrop-blur-sm border-none shadow-xl">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#1A1A1A] text-sm font-bold uppercase tracking-wide">Savings Goal</p>
              <p className="text-3xl font-bold text-[#1A1A1A]">73%</p>
              <p className="text-purple-600 text-sm font-bold mt-1">For next Umrah</p>
            </div>
            <Target className="h-10 w-10 text-[#00BFFF]" />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}