import { 
  collection, 
  doc, 
  addDoc, 
  getDoc, 
  getDocs, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'
import { FirestoreTransaction } from './types'

export const createTransaction = async (transactionData: Omit<FirestoreTransaction, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'transactions'), {
      ...transactionData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating transaction:', error)
    throw error
  }
}

export const getTransaction = async (transactionId: string): Promise<FirestoreTransaction | null> => {
  try {
    const docRef = doc(db, 'transactions', transactionId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as FirestoreTransaction
    } else {
      return null
    }
  } catch (error) {
    console.error('Error getting transaction:', error)
    throw error
  }
}

export const getUserTransactions = async (userId: string, limitCount: number = 50): Promise<FirestoreTransaction[]> => {
  try {
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    )
    
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FirestoreTransaction[]
  } catch (error) {
    console.error('Error getting user transactions:', error)
    throw error
  }
}

export const updateTransaction = async (transactionId: string, updates: Partial<FirestoreTransaction>) => {
  try {
    const docRef = doc(db, 'transactions', transactionId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating transaction:', error)
    throw error
  }
}