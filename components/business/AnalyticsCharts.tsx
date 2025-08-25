import React, { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Calendar, TrendingUp, BarChart3, Users, MapPin, Clock, DollarSign, Activity } from 'lucide-react'
import { useLanguage } from '../../utils/language/LanguageContext'

interface AnalyticsChartsProps {
  currency: string
}

export function AnalyticsCharts({ currency }: AnalyticsChartsProps) {
  const { t, isRTL } = useLanguage()
  const [timeRange, setTimeRange] = useState('7days')
  const [realtimeData, setRealtimeData] = useState(generateRealtimeData())
  const [showCustomRange, setShowCustomRange] = useState(false)

  // Generate mock real-time data
  function generateRealtimeData() {
    const now = new Date()
    const data = []
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(now)
      date.setDate(date.getDate() - i)
      
      data.push({
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        fullDate: date.toISOString().split('T')[0],
        revenue: Math.floor(Math.random() * 5000) + 1000,
        transactions: Math.floor(Math.random() * 50) + 10,
        customers: Math.floor(Math.random() * 30) + 5,
        avgOrder: Math.floor(Math.random() * 200) + 50
      })
    }
    
    return data
  }

  // Update data every 10 seconds to simulate real-time
  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeData(generateRealtimeData())
    }, 10000)
    
    return () => clearInterval(interval)
  }, [])

  const revenueData = realtimeData.slice(timeRange === '7days' ? -7 : timeRange === '30days' ? -30 : -1)

  const locationData = [
    { name: t('makkah'), value: 65, color: '#00BFFF' },
    { name: t('madinah'), value: 25, color: '#FFD700' },
    { name: 'Jeddah', value: 7, color: '#FF6B6B' },
    { name: 'Other', value: 3, color: '#4ECDC4' }
  ]

  const hourlyData = [
    { hour: '00:00', transactions: 2 },
    { hour: '02:00', transactions: 1 },
    { hour: '04:00', transactions: 3 },
    { hour: '06:00', transactions: 8 },
    { hour: '08:00', transactions: 15 },
    { hour: '10:00', transactions: 25 },
    { hour: '12:00', transactions: 35 },
    { hour: '14:00', transactions: 45 },
    { hour: '16:00', transactions: 38 },
    { hour: '18:00', transactions: 28 },
    { hour: '20:00', transactions: 18 },
    { hour: '22:00', transactions: 8 }
  ]

  const paymentMethodData = [
    { method: 'YusrPay Wallet', value: 60, color: '#00BFFF' },
    { method: 'Credit Card', value: 25, color: '#FFD700' },
    { method: 'Bank Transfer', value: 10, color: '#FF6B6B' },
    { method: 'Cash', value: 5, color: '#4ECDC4' }
  ]

  const customerData = realtimeData.slice(-14).map(item => ({
    date: item.date,
    newCustomers: Math.floor(Math.random() * 10) + 2,
    returningCustomers: Math.floor(Math.random() * 20) + 5,
    totalCustomers: Math.floor(Math.random() * 30) + 15
  }))

  // Fixed CustomTooltip with proper type checking
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 p-3 rounded-lg shadow-xl border border-gray-200 backdrop-blur-sm">
          <p className="font-bold text-[#1A1A1A] mb-1">{label}</p>
          {payload.map((entry: any, index: number) => {
            // Safe type checking for entry.name and entry.value
            const entryName = entry.name || entry.dataKey || 'Value'
            const entryValue = entry.value || 0
            const isRevenue = typeof entryName === 'string' && 
              (entryName.toLowerCase().includes('revenue') || 
               entryName.toLowerCase().includes('order') ||
               entryName.toLowerCase().includes('avg'))
            
            return (
              <p key={index} style={{ color: entry.color }} className="font-medium text-sm">
                {entryName}: {typeof entryValue === 'number' && isRevenue
                  ? `${entryValue.toLocaleString()} ${currency}` 
                  : entryValue.toLocaleString()}
              </p>
            )
          })}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* Real-time Data Indicator */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          <span className="text-white font-bold">Real-time Analytics</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1day">Today</SelectItem>
              <SelectItem value="7days">{t('time.last7Days')}</SelectItem>
              <SelectItem value="30days">{t('time.last30Days')}</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowCustomRange(!showCustomRange)}
            className="border-white/20 text-white hover:bg-white/10 font-bold"
          >
            <Calendar className="h-4 w-4 mr-2" />
            Custom Range
          </Button>
        </div>
      </div>

      {/* Custom Range Panel for Analytics */}
      {showCustomRange && (
        <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
              <Calendar className="h-5 w-5 text-[#00BFFF]" />
              <span>Custom Date Range</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A] text-base">From Date</Label>
                <Input
                  type="date"
                  className="bg-white border-gray-300 text-[#1A1A1A] font-medium focus:border-[#00BFFF] focus:ring-[#00BFFF]"
                />
              </div>
              
              <div className="space-y-2">
                <Label className="font-bold text-[#1A1A1A] text-base">To Date</Label>
                <Input
                  type="date"
                  className="bg-white border-gray-300 text-[#1A1A1A] font-medium focus:border-[#00BFFF] focus:ring-[#00BFFF]"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button className="bg-[#00BFFF] hover:bg-[#0099CC] font-bold">
                Apply Range
              </Button>
              <Button 
                variant="outline"
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                Clear
              </Button>
              <Select defaultValue="thisMonth">
                <SelectTrigger className="w-40 bg-white border-gray-300 text-[#1A1A1A] font-medium">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="yesterday">Yesterday</SelectItem>
                  <SelectItem value="thisWeek">This Week</SelectItem>
                  <SelectItem value="lastWeek">Last Week</SelectItem>
                  <SelectItem value="thisMonth">This Month</SelectItem>
                  <SelectItem value="lastMonth">Last Month</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="revenue" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-white/10 backdrop-blur-sm">
          <TabsTrigger value="revenue" className="text-white data-[state=active]:bg-white/20 font-bold">
            <DollarSign className="h-4 w-4 mr-1" />
            Revenue
          </TabsTrigger>
          <TabsTrigger value="transactions" className="text-white data-[state=active]:bg-white/20 font-bold">
            <Activity className="h-4 w-4 mr-1" />
            Transactions
          </TabsTrigger>
          <TabsTrigger value="customers" className="text-white data-[state=active]:bg-white/20 font-bold">
            <Users className="h-4 w-4 mr-1" />
            Customers
          </TabsTrigger>
          <TabsTrigger value="locations" className="text-white data-[state=active]:bg-white/20 font-bold">
            <MapPin className="h-4 w-4 mr-1" />
            Locations
          </TabsTrigger>
          <TabsTrigger value="performance" className="text-white data-[state=active]:bg-white/20 font-bold">
            <TrendingUp className="h-4 w-4 mr-1" />
            Performance
          </TabsTrigger>
        </TabsList>

        {/* Revenue Analytics */}
        <TabsContent value="revenue" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <TrendingUp className="h-5 w-5 text-[#00BFFF]" />
                  <span>Revenue Trend</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00BFFF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <YAxis 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#00BFFF"
                      strokeWidth={3}
                      fill="url(#revenueGradient)"
                      name="Revenue"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <BarChart3 className="h-5 w-5 text-[#00BFFF]" />
                  <span>Payment Methods</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={paymentMethodData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      nameKey="method"
                    >
                      {paymentMethodData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36}
                      wrapperStyle={{ fontSize: '12px', color: '#666' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Transactions Analytics */}
        <TabsContent value="transactions" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <Activity className="h-5 w-5 text-[#00BFFF]" />
                  <span>Daily Transactions</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="date" 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <YAxis 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar 
                      dataKey="transactions" 
                      fill="#00BFFF" 
                      name="Transactions"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <Clock className="h-5 w-5 text-[#00BFFF]" />
                  <span>Hourly Distribution</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis 
                      dataKey="hour" 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <YAxis 
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={{ stroke: '#ddd' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="transactions"
                      stroke="#FFD700"
                      strokeWidth={3}
                      dot={{ fill: '#FFD700', strokeWidth: 2, r: 4 }}
                      name="Transactions"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Customer Analytics */}
        <TabsContent value="customers" className="space-y-4">
          <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                <Users className="h-5 w-5 text-[#00BFFF]" />
                <span>Customer Growth</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={customerData}>
                  <defs>
                    <linearGradient id="newCustomersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00BFFF" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="returningCustomersGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FFD700" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#FFD700" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <YAxis 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="newCustomers"
                    stackId="1"
                    stroke="#00BFFF"
                    fill="url(#newCustomersGradient)"
                    name="New Customers"
                  />
                  <Area
                    type="monotone"
                    dataKey="returningCustomers"
                    stackId="1"
                    stroke="#FFD700"
                    fill="url(#returningCustomersGradient)"
                    name="Returning Customers"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Location Analytics */}
        <TabsContent value="locations" className="space-y-4">
          <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                <MapPin className="h-5 w-5 text-[#00BFFF]" />
                <span>Location Analytics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={locationData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}%`}
                    outerRadius={120}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                  >
                    {locationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Performance Analytics */}
        <TabsContent value="performance" className="space-y-4">
          <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                <TrendingUp className="h-5 w-5 text-[#00BFFF]" />
                <span>Average Order Value</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis 
                    dataKey="date" 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <YAxis 
                    tick={{ fill: '#666', fontSize: 12 }}
                    axisLine={{ stroke: '#ddd' }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="avgOrder"
                    stroke="#FF6B6B"
                    strokeWidth={3}
                    dot={{ fill: '#FF6B6B', strokeWidth: 2, r: 5 }}
                    name="Average Order Value"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}