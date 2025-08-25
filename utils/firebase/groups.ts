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
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'
import { FirestoreGroup } from './types'

export const createGroup = async (groupData: Omit<FirestoreGroup, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(db, 'groups'), {
      ...groupData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return docRef.id
  } catch (error) {
    console.error('Error creating group:', error)
    throw error
  }
}

export const getGroup = async (groupId: string): Promise<FirestoreGroup | null> => {
  try {
    const docRef = doc(db, 'groups', groupId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as FirestoreGroup
    } else {
      return null
    }
  } catch (error) {
    console.error('Error getting group:', error)
    throw error
  }
}

export const getUserGroups = async (userId: string): Promise<FirestoreGroup[]> => {
  try {
    const q = query(
      collection(db, 'groups'),
      where('members', 'array-contains', userId),
      orderBy('createdAt', 'desc')
    )
    
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    })) as FirestoreGroup[]
  } catch (error) {
    console.error('Error getting user groups:', error)
    throw error
  }
}

export const updateGroup = async (groupId: string, updates: Partial<FirestoreGroup>) => {
  try {
    const docRef = doc(db, 'groups', groupId)
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp()
    })
  } catch (error) {
    console.error('Error updating group:', error)
    throw error
  }
}