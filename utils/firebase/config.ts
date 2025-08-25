import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getMessaging, getToken, onMessage } from 'firebase/messaging'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyDemoKey-YusrPay-Replace-With-Real-Key",
  authDomain: "yusrpay-demo.firebaseapp.com",
  projectId: "yusrpay-demo",
  storageBucket: "yusrpay-demo.appspot.com",
  messagingSenderId: "123456789000",
  appId: "1:123456789000:web:abcdef123456789000",
  measurementId: "G-MEASUREMENT_ID"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)

// Initialize Firestore
export const db = getFirestore(app)

// Initialize Authentication
export const auth = getAuth(app)

// Initialize Cloud Messaging
export const messaging = typeof window !== 'undefined' ? getMessaging(app) : null

// Vapid Key for push notifications
const vapidKey = "BGHaUNYOZGHERE_YOUR_VAPID_KEY_GOES_HERE"

export const requestNotificationPermission = async () => {
  if (!messaging) {
    console.log('Messaging not supported')
    return null
  }

  try {
    const permission = await Notification.requestPermission()
    
    if (permission === 'granted') {
      console.log('Notification permission granted')
      
      const token = await getToken(messaging, { vapidKey })
      console.log('FCM Token:', token)
      
      return token
    } else {
      console.log('Notification permission denied')
      return null
    }
  } catch (error) {
    console.error('Error getting notification permission:', error)
    return null
  }
}

export const setupMessageListener = (callback: (payload: any) => void) => {
  if (!messaging) {
    console.log('Messaging not supported')
    return
  }

  onMessage(messaging, (payload) => {
    console.log('Message received:', payload)
    callback(payload)
  })
}

export default app