import React from 'react'
import { Wallet, Eye, EyeOff, Receipt } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { WalletData } from './types'
import { formatCurrency } from './utils'

interface WalletCardProps {
  wallet: WalletData | null
  showBalance: boolean
  onToggleBalance: () => void
  onOpenWalletDetails: () => void
}

export function WalletCard({ wallet, showBalance, onToggleBalance, onOpenWalletDetails }: WalletCardProps) {
  return (
    <Card className="bg-gradient-to-r from-[#2B6CB0] via-[#3182CE] to-[#2C7A7B] text-white border-none shadow-xl overflow-hidden relative">
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
      
      <CardHeader className="pb-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Wallet className="h-7 w-7" />
            <CardTitle className="text-2xl font-bold">YusrPay Wallet</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleBalance}
              className="text-white hover:bg-white/10"
            >
              {showBalance ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onOpenWalletDetails}
              className="text-white hover:bg-white/10"
            >
              <Receipt className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="space-y-6">
          {/* Balance Section */}
          <div>
            <p className="text-white text-base font-bold uppercase tracking-wide mb-2">Available Balance</p>
            <p className="text-5xl font-light tracking-tight text-white">
              {showBalance ? `${wallet?.balance?.toFixed(2) || '2,450.75'} ${wallet?.currency || 'SAR'}` : '••••••'}
            </p>
          </div>
          
          {/* Balance Breakdown */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-white text-sm uppercase tracking-wide font-bold">Total Balance</p>
              <p className="font-bold text-lg text-white">
                {showBalance ? `${((wallet?.balance || 2450.75) + 50).toFixed(0)}` : '••••'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-white text-sm uppercase tracking-wide font-bold">Available</p>
              <p className="font-bold text-lg text-white">
                {showBalance ? `${(wallet?.balance || 2450.75).toFixed(0)}` : '••••'}
              </p>
            </div>
            <div className="text-center">
              <p className="text-white text-sm uppercase tracking-wide font-bold">Pending</p>
              <p className="font-bold text-lg text-yellow-200">
                {showBalance ? '50' : '••'}
              </p>
            </div>
          </div>
          
          {/* Status and ID */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-white/20 text-white border-none font-bold">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                {wallet?.status || 'Active'}
              </Badge>
              <Badge variant="secondary" className="bg-white/20 text-white border-none font-bold">
                YP{Math.random().toString(36).substr(2, 8).toUpperCase()}
              </Badge>
            </div>
            <div className="text-sm text-white/80 font-medium">
              Last updated: Now
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}