import { 
  collection, 
  doc, 
  addDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'
import { FirestoreNotification } from './types'

export const createNotification = async (notificationData: Omit<FirestoreNotification, 'id' | 'createdAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'notifications'), {
      ...notificationData,
      createdAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating notification:', error)
    throw error
  }
}

export const getUserNotifications = async (userId: string, limitCount: number = 20): Promise<FirestoreNotification[]> => {
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FirestoreNotification[]
  } catch (error) {
    console.error('Error getting user notifications:', error)
    throw error
  }
}

export const markNotificationAsRead = async (notificationId: string) => {
  try {
    const docRef = doc(db, 'notifications', notificationId)
    await updateDoc(docRef, { isRead: true })
  } catch (error) {
    console.error('Error marking notification as read:', error)
    throw error
  }
}