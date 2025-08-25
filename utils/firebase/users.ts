import { 
  collection, 
  doc, 
  addDoc, 
  getDoc, 
  updateDoc, 
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'
import { FirestoreUser } from './types'

export const createUser = async (userData: Omit<FirestoreUser, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'users'), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating user:', error)
    throw error
  }
}

export const getUser = async (userId: string): Promise<FirestoreUser | null> => {
  try {
    const docRef = doc(db, 'users', userId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as FirestoreUser
    } else {
      return null
    }
  } catch (error) {
    console.error('Error getting user:', error)
    throw error
  }
}

export const updateUser = async (userId: string, updates: Partial<FirestoreUser>) => {
  try {
    const docRef = doc(db, 'users', userId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating user:', error)
    throw error
  }
}

export const updateUserFCMToken = async (userId: string, fcmToken: string) => {
  try {
    await updateUser(userId, { fcmToken })
  } catch (error) {
    console.error('Error updating FCM token:', error)
    throw error
  }
}