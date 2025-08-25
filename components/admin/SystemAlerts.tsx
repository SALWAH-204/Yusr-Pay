import React from 'react'
import { AlertTriangle, Info, X } from 'lucide-react'
import { Alert, AlertDescription } from '../ui/alert'
import { Button } from '../ui/button'
import { SystemAlert } from './types'

interface SystemAlertsProps {
  alerts: SystemAlert[]
  onDismiss: (alertId: string) => void
}

export function SystemAlerts({ alerts, onDismiss }: SystemAlertsProps) {
  if (alerts.length === 0) return null

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return <AlertTriangle className="h-4 w-4" />
      case 'info':
        return <Info className="h-4 w-4" />
      case 'error':
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <Info className="h-4 w-4" />
    }
  }

  const getAlertClass = (type: string) => {
    switch (type) {
      case 'warning':
        return 'bg-yellow-50 border-yellow-200'
      case 'info':
        return 'bg-blue-50 border-blue-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      default:
        return 'bg-gray-50 border-gray-200'
    }
  }

  return (
    <div className="space-y-2">
      {alerts.map((alert) => (
        <Alert key={alert.id} className={getAlertClass(alert.type)}>
          {getAlertIcon(alert.type)}
          <AlertDescription className="flex justify-between items-center">
            <span>{alert.message}</span>
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-500">{alert.timestamp}</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDismiss(alert.id)}
                className="h-6 w-6"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      ))}
    </div>
  )
}