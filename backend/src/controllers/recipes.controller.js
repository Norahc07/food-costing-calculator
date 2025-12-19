import { db } from '../config/firebaseAdmin.js'

// Helper function to get collection name based on user mode
const getCollectionName = (baseName, userMode) => {
  return userMode === 'guest' ? `${baseName}_guest` : baseName
}

export const getRecipes = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('recipes', userMode)
    const recipesRef = db.collection(collectionName)
    const snapshot = await recipesRef.orderBy('recipeName', 'asc').get()
    
    const recipes = []
    snapshot.forEach(doc => {
      recipes.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    res.json(recipes)
  } catch (error) {
    console.error('Error getting recipes:', error)
    res.status(500).json({ error: error.message })
  }
}

export const createRecipe = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('recipes', userMode)
    const recipeData = req.body
    const docRef = await db.collection(collectionName).add(recipeData)
    
    res.json({ id: docRef.id, ...recipeData })
  } catch (error) {
    console.error('Error creating recipe:', error)
    res.status(500).json({ error: error.message })
  }
}

export const updateRecipe = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('recipes', userMode)
    const { id } = req.params
    const recipeData = req.body
    
    await db.collection(collectionName).doc(id).update(recipeData)
    
    res.json({ id, ...recipeData })
  } catch (error) {
    console.error('Error updating recipe:', error)
    res.status(500).json({ error: error.message })
  }
}

export const deleteRecipe = async (req, res) => {
  try {
    const userMode = req.userMode || 'admin'
    const collectionName = getCollectionName('recipes', userMode)
    const { id } = req.params
    await db.collection(collectionName).doc(id).delete()
    
    res.json({ message: 'Recipe deleted successfully' })
  } catch (error) {
    console.error('Error deleting recipe:', error)
    res.status(500).json({ error: error.message })
  }
}
