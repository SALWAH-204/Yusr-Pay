import React, { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { Bell, LogOut, Settings } from 'lucide-react'
import { Button } from './ui/button'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { StatsGrid } from './admin/StatsGrid'
import { SystemAlerts } from './admin/SystemAlerts'
import { UserManagement } from './admin/UserManagement'
import { SystemAnalytics } from './admin/SystemAnalytics'
import { SystemStats, UserAccount, SystemAlert } from './admin/types'
import { MOCK_SYSTEM_STATS, MOCK_USERS, MOCK_ALERTS } from './admin/constants'
import { handleUserAction } from './admin/utils'

interface AdminDashboardProps {
  user: User
  onLogout: () => void
}

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [stats, setStats] = useState<SystemStats>(MOCK_SYSTEM_STATS)
  const [activeTab, setActiveTab] = useState('overview')
  const [users, setUsers] = useState<UserAccount[]>(MOCK_USERS)
  const [alerts, setAlerts] = useState<SystemAlert[]>(MOCK_ALERTS)

  useEffect(() => {
    // In a real app, fetch data from backend here
    setStats(MOCK_SYSTEM_STATS)
    setUsers(MOCK_USERS)
    setAlerts(MOCK_ALERTS)
  }, [])

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#001F3F] to-[#003366]">
      {/* Header */}
      <div className="p-6 pb-0">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12 border-2 border-white/20">
              <AvatarImage src="/placeholder-admin.jpg" />
              <AvatarFallback className="bg-[#00BFFF] text-white">
                AD
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-white text-lg font-medium">Admin Dashboard</h1>
              <p className="text-white/70 text-sm">YusrPay System Management</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
            >
              <Bell className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onLogout}
              className="text-white hover:bg-white/10"
            >
              <LogOut className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* System Alerts */}
        {alerts.length > 0 && (
          <div className="mb-6">
            <SystemAlerts alerts={alerts} onDismiss={handleDismissAlert} />
          </div>
        )}

        {/* Stats Grid */}
        <div className="mb-6">
          <StatsGrid stats={stats} />
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pb-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 bg-white/10 backdrop-blur-sm">
            <TabsTrigger 
              value="overview" 
              className="text-white data-[state=active]:bg-white data-[state=active]:text-[#001F3F]"
            >
              Overview
            </TabsTrigger>
            <TabsTrigger 
              value="users" 
              className="text-white data-[state=active]:bg-white data-[state=active]:text-[#001F3F]"
            >
              Users
            </TabsTrigger>
            <TabsTrigger 
              value="analytics" 
              className="text-white data-[state=active]:bg-white data-[state=active]:text-[#001F3F]"
            >
              Analytics
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <UserManagement 
              users={users.slice(0, 3)} 
              onUserAction={handleUserAction} 
            />
          </TabsContent>

          <TabsContent value="users" className="mt-6">
            <UserManagement 
              users={users} 
              onUserAction={handleUserAction} 
            />
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <SystemAnalytics stats={stats} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}