import React, { useState, useEffect } from 'react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Label } from '../ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { Badge } from '../ui/badge'
import { ScrollArea } from '../ui/scroll-area'
import { Separator } from '../ui/separator'
import { 
  Download, 
  FileText, 
  BarChart3, 
  Calendar, 
  Users, 
  DollarSign, 
  Mic, 
  TrendingUp,
  Filter,
  Eye,
  FileDown,
  Printer,
  Share2,
  RefreshCw,
  Clock,
  Target,
  Activity
} from 'lucide-react'
import { useLanguage } from '../../utils/language/LanguageContext'

interface ReportsPanelsProps {
  currency: string
}

export function ReportsPanels({ currency }: ReportsPanelsProps) {
  const { t } = useLanguage()
  const [activeReport, setActiveReport] = useState('daily')
  const [dateRange, setDateRange] = useState({ from: '', to: '' })
  const [showCustomRange, setShowCustomRange] = useState(false)
  const [loading, setLoading] = useState(false)
  const [lastUpdated, setLastUpdated] = useState(new Date())

  // Generate realistic mock data for different time periods
  const generateDailyData = () => {
    const hours = []
    for (let i = 0; i < 24; i++) {
      hours.push({
        hour: `${i.toString().padStart(2, '0')}:00`,
        revenue: Math.floor(Math.random() * 1000) + 200,
        transactions: Math.floor(Math.random() * 20) + 2,
        customers: Math.floor(Math.random() * 15) + 1
      })
    }
    return hours
  }

  const generateWeeklyData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    return days.map(day => ({
      day,
      revenue: Math.floor(Math.random() * 8000) + 2000,
      transactions: Math.floor(Math.random() * 150) + 30,
      customers: Math.floor(Math.random() * 80) + 20,
      profit: Math.floor(Math.random() * 2000) + 500
    }))
  }

  const generateMonthlyData = () => {
    const weeks = []
    for (let i = 1; i <= 4; i++) {
      weeks.push({
        week: `Week ${i}`,
        revenue: Math.floor(Math.random() * 25000) + 10000,
        transactions: Math.floor(Math.random() * 800) + 200,
        customers: Math.floor(Math.random() * 300) + 100,
        profit: Math.floor(Math.random() * 8000) + 3000,
        growth: Math.floor(Math.random() * 30) + 5
      })
    }
    return weeks
  }

  const generateTranscriptionData = () => {
    const transcriptions = [
      { id: 1, date: '2024-01-15', customer: 'Ahmed Al-Rashid', content: 'Payment for hotel booking - Grand Mosque view room', duration: '00:45', confidence: 98 },
      { id: 2, date: '2024-01-15', customer: 'Fatima Hassan', content: 'Transport service from airport to Madinah', duration: '01:12', confidence: 95 },
      { id: 3, date: '2024-01-14', customer: 'Omar Khalil', content: 'Food order - traditional meal for family of 4', duration: '00:38', confidence: 97 },
      { id: 4, date: '2024-01-14', customer: 'Aisha Mohamed', content: 'Shopping assistance - religious items and souvenirs', duration: '02:05', confidence: 92 },
      { id: 5, date: '2024-01-13', customer: 'Mohammed Ali', content: 'Hajj guidance service - complete package', duration: '03:20', confidence: 99 }
    ]
    return transcriptions
  }

  const generateCustomerData = () => {
    return {
      total: 1429,
      new: 127,
      returning: 1302,
      engagement: 89,
      satisfaction: 94,
      demographics: [
        { country: 'Saudi Arabia', count: 425, percentage: 30 },
        { country: 'Indonesia', count: 285, percentage: 20 },
        { country: 'Pakistan', count: 214, percentage: 15 },
        { country: 'India', count: 171, percentage: 12 },
        { country: 'Bangladesh', count: 143, percentage: 10 },
        { country: 'Others', count: 191, percentage: 13 }
      ],
      ageGroups: [
        { group: '18-25', count: 185, percentage: 13 },
        { group: '26-35', count: 428, percentage: 30 },
        { group: '36-45', count: 457, percentage: 32 },
        { group: '46-55', count: 243, percentage: 17 },
        { group: '55+', count: 116, percentage: 8 }
      ]
    }
  }

  const generateFinancialData = () => {
    return {
      totalRevenue: 245380,
      totalProfit: 73614,
      profitMargin: 30,
      expenses: 171766,
      breakdown: [
        { category: 'Payment Processing', amount: 12269, percentage: 7.1 },
        { category: 'Platform Fees', amount: 17199, percentage: 10.0 },
        { category: 'Customer Support', amount: 25765, percentage: 15.0 },
        { category: 'Marketing', amount: 34353, percentage: 20.0 },
        { category: 'Operations', amount: 42941, percentage: 25.0 },
        { category: 'Technology', amount: 39239, percentage: 22.9 }
      ],
      monthlyTrend: generateMonthlyData()
    }
  }

  const dailyData = generateDailyData()
  const weeklyData = generateWeeklyData()
  const monthlyData = generateMonthlyData()
  const transcriptionData = generateTranscriptionData()
  const customerData = generateCustomerData()
  const financialData = generateFinancialData()

  const handleRefreshData = () => {
    setLoading(true)
    setTimeout(() => {
      setLastUpdated(new Date())
      setLoading(false)
    }, 1000)
  }

  const handleExport = (format: 'pdf' | 'csv' | 'excel') => {
    console.log(`Exporting ${activeReport} report as ${format}`)
    // Placeholder for actual export functionality
  }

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
               entryName.toLowerCase().includes('profit') ||
               entryName.toLowerCase().includes('order'))
            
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
      {/* Enhanced Header with Custom Range Fix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${loading ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></div>
            <span className="text-white font-bold text-lg">Reports Dashboard</span>
            <Badge variant="secondary" className="bg-white/20 text-white font-bold">
              Last updated: {lastUpdated.toLocaleTimeString()}
            </Badge>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleRefreshData}
              disabled={loading}
              className="border-white/50 bg-white/10 text-white hover:bg-white/20 hover:border-white/70 font-bold transition-all"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setShowCustomRange(!showCustomRange)}
              className="border-white/50 bg-white/10 text-white hover:bg-white/20 hover:border-white/70 font-bold transition-all"
            >
              <Calendar className="h-4 w-4 mr-2" />
              Custom Range
            </Button>
          </div>
        </div>

        {/* Fixed Custom Range Panel with High Contrast */}
        {showCustomRange && (
          <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                <Filter className="h-5 w-5 text-[#00BFFF]" />
                <span>Custom Date Range</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="font-bold text-[#1A1A1A] text-base">From Date</Label>
                  <Input
                    type="date"
                    value={dateRange.from}
                    onChange={(e) => setDateRange({ ...dateRange, from: e.target.value })}
                    className="bg-white border-gray-300 text-[#1A1A1A] font-medium focus:border-[#00BFFF] focus:ring-[#00BFFF]"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label className="font-bold text-[#1A1A1A] text-base">To Date</Label>
                  <Input
                    type="date"
                    value={dateRange.to}
                    onChange={(e) => setDateRange({ ...dateRange, to: e.target.value })}
                    className="bg-white border-gray-300 text-[#1A1A1A] font-medium focus:border-[#00BFFF] focus:ring-[#00BFFF]"
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button 
                  className="bg-[#00BFFF] hover:bg-[#0099CC] font-bold"
                  onClick={() => console.log('Apply custom range:', dateRange)}
                >
                  Apply Range
                </Button>
                <Button 
                  variant="outline"
                  className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
                  onClick={() => setDateRange({ from: '', to: '' })}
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
                    <SelectItem value="thisQuarter">This Quarter</SelectItem>
                    <SelectItem value="thisYear">This Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Report Type Selection */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { id: 'daily', icon: Clock, label: '📊 Daily Report', desc: 'Last 24 hours' },
          { id: 'weekly', icon: BarChart3, label: '📈 Weekly Report', desc: 'Last 7 days' },
          { id: 'monthly', icon: Calendar, label: '📅 Monthly Report', desc: 'Last 30 days' },
          { id: 'transcription', icon: Mic, label: '🎙 Transcription Report', desc: 'All transcriptions' },
          { id: 'customer', icon: Users, label: '👥 Customer Report', desc: 'User analytics' },
          { id: 'financial', icon: DollarSign, label: '💰 Financial Report', desc: 'Revenue & profit' }
        ].map((report) => (
          <Button
            key={report.id}
            variant={activeReport === report.id ? "default" : "outline"}
            className={`flex flex-col items-center space-y-2 p-4 h-auto transition-all ${
              activeReport === report.id 
                ? 'bg-[#00BFFF] text-white hover:bg-[#0099CC] shadow-lg' 
                : 'bg-white/98 text-[#1A1A1A] border-gray-300 hover:bg-gray-100 shadow-xl'
            } font-bold`}
            onClick={() => setActiveReport(report.id)}
          >
            <report.icon className={`h-6 w-6 ${activeReport === report.id ? 'text-white' : 'text-[#00BFFF]'}`} />
            <div className="text-center">
              <div className="text-sm">{report.label}</div>
              <div className={`text-xs ${activeReport === report.id ? 'text-white/80' : 'text-[#555555]'} font-medium`}>
                {report.desc}
              </div>
            </div>
          </Button>
        ))}
      </div>

      {/* Export Controls */}
      <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Eye className="h-5 w-5 text-[#00BFFF]" />
              <span className="font-bold text-[#1A1A1A]">Export Options</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleExport('pdf')}
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                <FileDown className="h-4 w-4 mr-2 text-[#00BFFF]" />
                PDF
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleExport('csv')}
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                <Download className="h-4 w-4 mr-2 text-[#00BFFF]" />
                CSV
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => handleExport('excel')}
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                <FileText className="h-4 w-4 mr-2 text-[#00BFFF]" />
                Excel
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                <Printer className="h-4 w-4 mr-2 text-[#00BFFF]" />
                Print
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="border-gray-300 text-[#1A1A1A] hover:bg-gray-100 font-bold"
              >
                <Share2 className="h-4 w-4 mr-2 text-[#00BFFF]" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <div className="space-y-6">
        {/* Daily Report */}
        {activeReport === 'daily' && (
          <div className="space-y-4">
            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <Clock className="h-6 w-6 text-[#00BFFF]" />
                  <span>Daily Performance - Last 24 Hours</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <AreaChart data={dailyData}>
                    <defs>
                      <linearGradient id="dailyRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00BFFF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00BFFF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="hour" tick={{ fill: '#666', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#666', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#00BFFF"
                      strokeWidth={3}
                      fill="url(#dailyRevenue)"
                      name="Hourly Revenue"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Activity className="h-8 w-8 text-[#00BFFF] mx-auto mb-3" />
                  <div className="text-3xl font-bold text-[#1A1A1A]">
                    {dailyData.reduce((sum, item) => sum + item.transactions, 0)}
                  </div>
                  <div className="text-[#555555] font-medium">Total Transactions</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-[#1A1A1A]">
                    {dailyData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()} {currency}
                  </div>
                  <div className="text-[#555555] font-medium">Total Revenue</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Users className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                  <div className="text-3xl font-bold text-[#1A1A1A]">
                    {dailyData.reduce((sum, item) => sum + item.customers, 0)}
                  </div>
                  <div className="text-[#555555] font-medium">Unique Customers</div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Weekly Report */}
        {activeReport === 'weekly' && (
          <div className="space-y-4">
            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <BarChart3 className="h-6 w-6 text-[#00BFFF]" />
                  <span>Weekly Analysis - Last 7 Days</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="day" tick={{ fill: '#666', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#666', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="revenue" fill="#00BFFF" name="Revenue" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="profit" fill="#FFD700" name="Profit" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {weeklyData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()} {currency}
                  </div>
                  <div className="text-[#555555] font-medium">Weekly Revenue</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-[#00BFFF]">
                    {weeklyData.reduce((sum, item) => sum + item.profit, 0).toLocaleString()} {currency}
                  </div>
                  <div className="text-[#555555] font-medium">Weekly Profit</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {weeklyData.reduce((sum, item) => sum + item.transactions, 0)}
                  </div>
                  <div className="text-[#555555] font-medium">Total Transactions</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold text-orange-600">
                    {Math.round(weeklyData.reduce((sum, item) => sum + item.customers, 0) / weeklyData.length)}
                  </div>
                  <div className="text-[#555555] font-medium">Avg Daily Customers</div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Monthly Report */}
        {activeReport === 'monthly' && (
          <div className="space-y-4">
            <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                  <Calendar className="h-6 w-6 text-[#00BFFF]" />
                  <span>Monthly Trends - Last 30 Days</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="week" tick={{ fill: '#666', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#666', fontSize: 12 }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="revenue" stroke="#00BFFF" strokeWidth={3} name="Revenue" />
                    <Line type="monotone" dataKey="profit" stroke="#FFD700" strokeWidth={3} name="Profit" />
                    <Line type="monotone" dataKey="growth" stroke="#FF6B6B" strokeWidth={3} name="Growth %" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Monthly Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Total Revenue</span>
                      <span className="font-bold text-[#1A1A1A]">
                        {monthlyData.reduce((sum, item) => sum + item.revenue, 0).toLocaleString()} {currency}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Total Profit</span>
                      <span className="font-bold text-green-600">
                        {monthlyData.reduce((sum, item) => sum + item.profit, 0).toLocaleString()} {currency}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Avg Growth</span>
                      <span className="font-bold text-[#00BFFF]">
                        {Math.round(monthlyData.reduce((sum, item) => sum + item.growth, 0) / monthlyData.length)}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Best Week</span>
                      <span className="font-bold text-[#1A1A1A]">Week 3</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Peak Revenue</span>
                      <span className="font-bold text-green-600">
                        {Math.max(...monthlyData.map(item => item.revenue)).toLocaleString()} {currency}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-[#555555] font-medium">Growth Trend</span>
                      <Badge className="bg-green-100 text-green-800 font-bold">Increasing</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Transcription Report */}
        {activeReport === 'transcription' && (
          <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-[#1A1A1A]">
                <Mic className="h-6 w-6 text-[#00BFFF]" />
                <span>Voice Transcription Report</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {transcriptionData.map((transcription) => (
                    <div key={transcription.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-bold text-[#1A1A1A]">{transcription.customer}</h4>
                          <p className="text-sm text-[#555555] font-medium">{transcription.date}</p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-[#00BFFF] text-white font-bold">
                            {transcription.confidence}% Confidence
                          </Badge>
                          <p className="text-sm text-[#555555] font-medium mt-1">{transcription.duration}</p>
                        </div>
                      </div>
                      <p className="text-[#1A1A1A] font-medium bg-white p-3 rounded border border-gray-200">
                        "{transcription.content}"
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        )}

        {/* Customer Report */}
        {activeReport === 'customer' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-[#00BFFF] mx-auto mb-3" />
                  <div className="text-4xl font-bold text-[#1A1A1A]">{customerData.total}</div>
                  <div className="text-[#555555] font-medium">Total Customers</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Target className="h-12 w-12 text-green-600 mx-auto mb-3" />
                  <div className="text-4xl font-bold text-[#1A1A1A]">{customerData.engagement}%</div>
                  <div className="text-[#555555] font-medium">Engagement Rate</div>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                  <div className="text-4xl font-bold text-[#1A1A1A]">{customerData.satisfaction}%</div>
                  <div className="text-[#555555] font-medium">Satisfaction</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Customer Demographics</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={customerData.demographics}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="count"
                        label={({ country, percentage }) => `${country}: ${percentage}%`}
                      >
                        {customerData.demographics.map((entry, index) => (
                          <Cell key={`demo-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Age Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={customerData.ageGroups}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="group" tick={{ fill: '#666', fontSize: 12 }} />
                      <YAxis tick={{ fill: '#666', fontSize: 12 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="count" fill="#00BFFF" name="Customers" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Financial Report */}
        {activeReport === 'financial' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <DollarSign className="h-8 w-8 text-white mx-auto mb-3" />
                  <div className="text-3xl font-bold">{financialData.totalRevenue.toLocaleString()} {currency}</div>
                  <div className="text-white/80 font-medium">Total Revenue</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-8 w-8 text-white mx-auto mb-3" />
                  <div className="text-3xl font-bold">{financialData.totalProfit.toLocaleString()} {currency}</div>
                  <div className="text-white/80 font-medium">Net Profit</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Target className="h-8 w-8 text-white mx-auto mb-3" />
                  <div className="text-3xl font-bold">{financialData.profitMargin}%</div>
                  <div className="text-white/80 font-medium">Profit Margin</div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-none shadow-xl">
                <CardContent className="p-6 text-center">
                  <Activity className="h-8 w-8 text-white mx-auto mb-3" />
                  <div className="text-3xl font-bold">{financialData.expenses.toLocaleString()} {currency}</div>
                  <div className="text-white/80 font-medium">Total Expenses</div>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Expense Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={financialData.breakdown}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={5}
                        dataKey="amount"
                        label={({ category, percentage }) => `${category}: ${percentage}%`}
                      >
                        {financialData.breakdown.map((entry, index) => (
                          <Cell key={`expense-${index}`} fill={`hsl(${index * 60}, 70%, 50%)`} />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/98 backdrop-blur-sm border-none shadow-xl">
                <CardHeader>
                  <CardTitle className="text-[#1A1A1A]">Financial Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={financialData.monthlyTrend}>
                      <defs>
                        <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="week" tick={{ fill: '#666', fontSize: 12 }} />
                      <YAxis tick={{ fill: '#666', fontSize: 12 }} />
                      <Tooltip content={<CustomTooltip />} />
                      <Area
                        type="monotone"
                        dataKey="profit"
                        stroke="#10B981"
                        strokeWidth={3}
                        fill="url(#profitGradient)"
                        name="Weekly Profit"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}