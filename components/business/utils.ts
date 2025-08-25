import { Transaction } from './types'

export const formatCurrency = (amount: number, currency: string) => {
  return new Intl.NumberFormat('en-SA', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2
  }).format(amount)
}

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-green-100 text-green-800'
    case 'pending':
      return 'bg-yellow-100 text-yellow-800'
    case 'failed':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text)
}

export const generateQRCodeSVG = (data: string, size: number = 200) => {
  const cellSize = size / 25
  const pattern = Array.from({ length: 25 }, () => 
    Array.from({ length: 25 }, () => Math.random() > 0.5 ? 1 : 0)
  )

  return {
    width: size,
    height: size,
    pattern
  }
}

export const generatePaymentLink = (baseUrl: string, linkData: any) => {
  const encodedData = btoa(JSON.stringify(linkData))
  return ${baseUrl}/pay/${encodedData}
}

export const validateQRInput = (amount: string, description: string) => {
  return amount.trim() !== '' && description.trim() !== ''
}

export const validateLinkInput = (amount: string, description: string) => {
  return amount.trim() !== '' && description.trim() !== ''
}