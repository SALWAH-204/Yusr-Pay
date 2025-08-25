import React from 'react'
import { 
  Users,
  Building,
  TrendingUp,
  DollarSign,
  Activity,
  AlertTriangle,
  MessageSquare,
  Shield
} from 'lucide-react'
import { Card, CardContent } from '../ui/card'
import { SystemStats } from './types'
import { formatCurrency, formatNumber } from './utils'

interface StatsGridProps {
  stats: SystemStats
}

export function StatsGrid({ stats }: StatsGridProps) {
  const statCards = [
    {
      title: 'Total Users',
      value: formatNumber(stats.totalUsers),
      icon: Users,
      gradient: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-100'
    },
    {
      title: 'Total Volume',
      value: formatCurrency(stats.totalVolume),
      icon: DollarSign,
      gradient: 'from-green-500 to-green-600',
      textColor: 'text-green-100'
    },
    {
      title: 'Active Today',
      value: formatNumber(stats.dailyActiveUsers),
      icon: Activity,
      gradient: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-100'
    },
    {
      title: 'Support Tickets',
      value: stats.supportTickets.toString(),
      icon: MessageSquare,
      gradient: 'from-orange-500 to-orange-600',
      textColor: 'text-orange-100'
    }
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((card, index) => (
        <Card key={index} className={`bg-gradient-to-r ${card.gradient} text-white border-none`}>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className={`${card.textColor} text-sm`}>{card.title}</p>
                <p className="text-2xl font-semibold">{card.value}</p>
              </div>
              <card.icon className={`h-8 w-8 ${card.textColor}`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}