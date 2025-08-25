import { User } from '@supabase/supabase-js'
import { supabase } from '../../utils/supabase/client'
import { projectId } from '../../utils/supabase/info'
import { WalletData, ProfileSettings } from './types'

export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-SA', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount)
}

export const fetchWalletData = async (user: User): Promise<WalletData | null> => {
  try {
    const { data: { session } } = await supabase.auth.getSession()
    const accessToken = session?.access_token

    const response = await fetch(
      `https://${projectId}.supabase.co/functions/v1/make-server-c55bc707/wallet/${user.id}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`
        }
      }
    )
    
    if (response.ok) {
      const data = await response.json()
      return data.wallet
    }
    return null
  } catch (error) {
    console.error('Failed to fetch wallet data:', error)
    return null
  }
}

export const saveProfileSettings = async (settings: ProfileSettings): Promise<boolean> => {
  try {
    const { error } = await supabase.auth.updateUser({
      data: {
        name: settings.name,
        phone: settings.phone,
        language: settings.language,
        currency: settings.currency,
        location: settings.location
      }
    })

    if (error) throw error
    return true
  } catch (error) {
    console.error('Failed to update profile:', error)
    return false
  }
}

export const getInitialProfileSettings = (user: User): ProfileSettings => ({
  name: user.user_metadata?.name || 'Pilgrim',
  email: user.email || '',
  phone: user.user_metadata?.phone || '',
  language: 'en',
  currency: 'SAR',
  notifications: true,
  location: 'Mecca',
  profileImage: user.user_metadata?.avatar_url || ''
})