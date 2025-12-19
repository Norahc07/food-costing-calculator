import { db } from '../config/firebaseAdmin.js'

// Helper function to get collection name based on user mode
const getCollectionName = (baseName, userMode) => {
  return userMode === 'guest' ? `${baseName}_guest` : baseName
}

export const getOPEX = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('opex', userMode)
    const opexRef = db.collection(collectionName)
    const snapshot = await opexRef.orderBy('expense', 'asc').get()
    
    const opex = []
    snapshot.forEach(doc => {
      opex.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    res.json(opex)
  } catch (error) {
    console.error('Error getting OPEX:', error)
    res.status(500).json({ error: error.message })
  }
}

export const createOPEX = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('opex', userMode)
    const opexData = req.body
    const docRef = await db.collection(collectionName).add(opexData)
    
    res.json({ id: docRef.id, ...opexData })
  } catch (error) {
    console.error('Error creating OPEX:', error)
    res.status(500).json({ error: error.message })
  }
}

export const updateOPEX = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('opex', userMode)
    const { id } = req.params
    const opexData = req.body
    
    await db.collection(collectionName).doc(id).update(opexData)
    
    res.json({ id, ...opexData })
  } catch (error) {
    console.error('Error updating OPEX:', error)
    res.status(500).json({ error: error.message })
  }
}

export const deleteOPEX = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('opex', userMode)
    const { id } = req.params
    await db.collection(collectionName).doc(id).delete()
    
    res.json({ message: 'OPEX deleted successfully' })
  } catch (error) {
    console.error('Error deleting OPEX:', error)
    res.status(500).json({ error: error.message })
  }
}
