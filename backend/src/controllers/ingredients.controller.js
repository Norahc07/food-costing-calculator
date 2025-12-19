import { db } from '../config/firebaseAdmin.js'

// Helper function to get collection name based on user mode
const getCollectionName = (baseName, userMode) => {
  return userMode === 'guest' ? `${baseName}_guest` : baseName
}

export const getIngredients = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin' // Default to admin if not set
    const { recipeName } = req.query
    const collectionName = getCollectionName('ingredients', userMode)
    let snapshot
    
    if (recipeName) {
      // Filter by recipe name
      const ingredientsRef = db.collection(collectionName)
      snapshot = await ingredientsRef
        .where('recipeName', '==', recipeName)
        .orderBy('ingredient', 'asc')
        .get()
    } else {
      // Get all ingredients, ordered by recipe name only (to avoid composite index requirement)
      const ingredientsRef = db.collection(collectionName)
      snapshot = await ingredientsRef.orderBy('recipeName', 'asc').get()
    }
    
    const ingredients = []
    snapshot.forEach(doc => {
      ingredients.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    // Sort by ingredient name in memory if not filtering by recipe
    if (!recipeName) {
      ingredients.sort((a, b) => {
        if (a.recipeName !== b.recipeName) {
          return (a.recipeName || '').localeCompare(b.recipeName || '')
        }
        return (a.ingredient || '').localeCompare(b.ingredient || '')
      })
    }
    
    res.json(ingredients)
  } catch (error) {
    console.error('Error getting ingredients:', error)
    res.status(500).json({ error: error.message })
  }
}

export const createIngredient = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('ingredients', userMode)
    const ingredientData = req.body
    const docRef = await db.collection(collectionName).add(ingredientData)
    
    res.json({ id: docRef.id, ...ingredientData })
  } catch (error) {
    console.error('Error creating ingredient:', error)
    res.status(500).json({ error: error.message })
  }
}

export const updateIngredient = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('ingredients', userMode)
    const { id } = req.params
    const ingredientData = req.body
    
    await db.collection(collectionName).doc(id).update(ingredientData)
    
    res.json({ id, ...ingredientData })
  } catch (error) {
    console.error('Error updating ingredient:', error)
    res.status(500).json({ error: error.message })
  }
}

export const deleteIngredient = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('ingredients', userMode)
    const { id } = req.params
    await db.collection(collectionName).doc(id).delete()
    
    res.json({ message: 'Ingredient deleted successfully' })
  } catch (error) {
    console.error('Error deleting ingredient:', error)
    res.status(500).json({ error: error.message })
  }
}
