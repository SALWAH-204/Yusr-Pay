import { Badge } from '../ui/badge'
import { UserAction } from './types'

export const getStatusBadge = (status: string) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-500">Active</Badge>
    case 'suspended':
      return <Badge variant="destructive">Suspended</Badge>
    case 'flagged':
      return <Badge className="bg-yellow-500">Flagged</Badge>
    default:
      return <Badge variant="secondary">{status}</Badge>
  }
}

export const handleUserAction = (userId: string, action: UserAction) => {
  switch (action) {
    case 'view':
      alert(`Viewing details for user ${userId}`)
      break
    case 'suspend':
      alert(`Suspending user ${userId}`)
      break
    case 'approve':
      alert(`Approving user ${userId}`)
      break
  }
}

export const formatCurrency = (amount: number): string => {
  if (amount >= 1000000) {
    return `${(amount / 1000000).toFixed(1)}M SAR`
  } else if (amount >= 1000) {
    return `${(amount / 1000).toFixed(1)}K SAR`
  }
  return `${amount.toFixed(0)} SAR`
}

export const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`
  }
  return num.toString()
}