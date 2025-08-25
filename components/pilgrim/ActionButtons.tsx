import React from 'react'
import { Button } from '../ui/button'
import { QuickAction } from './types'

interface ActionButtonsProps {
  title: string
  actions: QuickAction[]
  onActionClick: (actionId: string) => void
}

export function ActionButtons({ title, actions, onActionClick }: ActionButtonsProps) {
  return (
    <div className="mb-6">
      <h2 className="text-white text-xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-4 gap-4">
        {actions.map((action) => (
          <Button
            key={action.id}
            variant="ghost"
            onClick={() => onActionClick(action.id)}
            className="flex flex-col items-center space-y-3 p-4 h-auto bg-white/10 hover:bg-white/20 text-white border-none rounded-xl transition-all hover:scale-105 shadow-lg"
          >
            <div className={`p-3 rounded-full ${action.color} shadow-lg`}>
              <action.icon className="h-6 w-6 text-white" />
            </div>
            <span className="text-sm font-bold text-white">{action.label}</span>
          </Button>
        ))}
      </div>
    </div>
  )
}