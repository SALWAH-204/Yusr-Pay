import React from 'react'
import { Eye, Ban, CheckCircle, Building, UserCheck } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { Button } from '../ui/button'
import { UserAccount, UserAction } from './types'
import { getStatusBadge } from './utils'

interface UserManagementProps {
  users: UserAccount[]
  onUserAction: (userId: string, action: UserAction) => void
}

export function UserManagement({ users, onUserAction }: UserManagementProps) {
  return (
    <Card className="bg-white/95 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-[#001F3F]">User Management</CardTitle>
        <CardDescription>Monitor and manage user accounts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div
              key={user.id}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:bg-gray-50"
            >
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={`/placeholder-${user.type}.jpg`} />
                  <AvatarFallback className="bg-[#00BFFF] text-white">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center space-x-2">
                    <p className="font-medium">{user.name}</p>
                    {user.type === 'business' ? (
                      <Building className="h-4 w-4 text-gray-400" />
                    ) : (
                      <UserCheck className="h-4 w-4 text-gray-400" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{user.email}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Registered: {user.registrationDate}</span>
                    <span>Last active: {user.lastActive}</span>
                    <span>{user.transactionCount} transactions</span>
                    {user.flagCount > 0 && (
                      <span className="text-red-500">{user.flagCount} flags</span>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {getStatusBadge(user.status)}
                <div className="flex space-x-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onUserAction(user.id, 'view')}
                  >
                    <Eye className="h-3 w-3" />
                  </Button>
                  {user.status === 'flagged' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUserAction(user.id, 'approve')}
                      className="text-green-600 hover:text-green-700"
                    >
                      <CheckCircle className="h-3 w-3" />
                    </Button>
                  )}
                  {user.status === 'active' && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onUserAction(user.id, 'suspend')}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Ban className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}