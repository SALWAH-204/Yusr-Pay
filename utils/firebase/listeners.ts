import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit,
  onSnapshot
} from 'firebase/firestore'
import { db } from './config'
import { FirestoreNotification, FirestoreTransaction } from './types'

export const listenToUserNotifications = (userId: string, callback: (notifications: FirestoreNotification[]) => void) => {
  const q = query(
    collection(db, 'notifications'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(20)
  )
  
  return onSnapshot(q, (snapshot) => {
    const notifications = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FirestoreNotification[]
    callback(notifications)
  })
}

export const listenToUserTransactions = (userId: string, callback: (transactions: FirestoreTransaction[]) => void) => {
  const q = query(
    collection(db, 'transactions'),
    where('userId', '==', userId),
    orderBy('createdAt', 'desc'),
    limit(50)
  )
  
  return onSnapshot(q, (snapshot) => {
    const transactions = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FirestoreTransaction[]
    callback(transactions)
  })
}

export const listenToTransactionUpdates = (transactionId: string, callback: (transaction: FirestoreTransaction | null) => void) => {
  const docRef = doc(db, 'transactions', transactionId)
  
  return onSnapshot(docRef, (doc) => {
    if (doc.exists()) {
      callback({ id: doc.id, ...doc.data() } as FirestoreTransaction)
    } else {
      callback(null)
    }
  })
}