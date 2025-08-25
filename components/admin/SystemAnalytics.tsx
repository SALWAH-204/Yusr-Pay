import React from 'react'
import { BarChart3, TrendingUp, Users, Shield } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { SystemStats } from './types'

interface SystemAnalyticsProps {
  stats: SystemStats
}

export function SystemAnalytics({ stats }: SystemAnalyticsProps) {
  return (
    <div className="space-y-4">
      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-[#001F3F]">System Performance</CardTitle>
          <CardDescription>Key performance indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-xl">
              <BarChart3 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-semibold text-blue-600">94%</p>
              <p className="text-sm text-gray-600">System Uptime</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-xl">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-semibold text-green-600">+23%</p>
              <p className="text-sm text-gray-600">Monthly Growth</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-[#001F3F]">User Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-blue-500" />
                <span>Pilgrims</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-blue-500 rounded-full" 
                    style={{ width: `${(stats.activePilgrims / stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {Math.round((stats.activePilgrims / stats.totalUsers) * 100)}%
                </span>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-green-500" />
                <span>Businesses</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full">
                  <div 
                    className="h-2 bg-green-500 rounded-full" 
                    style={{ width: `${(stats.registeredBusinesses / stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-gray-600">
                  {Math.round((stats.registeredBusinesses / stats.totalUsers) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/95 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-[#001F3F]">Security Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="p-3 bg-red-50 rounded-xl">
              <p className="text-2xl font-semibold text-red-600">{stats.flaggedAccounts}</p>
              <p className="text-sm text-gray-600">Flagged Accounts</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <p className="text-2xl font-semibold text-green-600">99.2%</p>
              <p className="text-sm text-gray-600">Security Score</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}