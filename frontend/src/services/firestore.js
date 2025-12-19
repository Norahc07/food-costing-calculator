import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where
} from 'firebase/firestore'
import { db } from '../config/firebaseConfig.js'

// Helper function to get collection name based on user mode
const getCollectionName = (baseName, userMode) => {
  return userMode === 'guest' ? `${baseName}_guest` : baseName
}

// Ingredients CRUD
export const getIngredients = async (recipeName = null, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('ingredients', userMode)
    let q
    
    if (recipeName) {
      // Filter by recipe name
      q = query(
        collection(db, collectionName),
        orderBy('recipeName', 'asc')
      )
    } else {
      // Get all ingredients
      q = query(
        collection(db, collectionName),
        orderBy('recipeName', 'asc')
      )
    }
    const querySnapshot = await getDocs(q)
    let ingredients = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    
    // Filter by recipeName if provided
    if (recipeName) {
      ingredients = ingredients.filter(ing => ing.recipeName === recipeName)
    }
    
    // Sort by recipe name then ingredient name
    ingredients.sort((a, b) => {
      if (a.recipeName !== b.recipeName) {
        return (a.recipeName || '').localeCompare(b.recipeName || '')
      }
      return (a.ingredient || '').localeCompare(b.ingredient || '')
    })
    
    return ingredients
  } catch (error) {
    console.error('Error getting ingredients:', error)
    throw error
  }
}

export const createIngredient = async (ingredientData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('ingredients', userMode)
    const docRef = await addDoc(collection(db, collectionName), ingredientData)
    return { id: docRef.id, ...ingredientData }
  } catch (error) {
    console.error('Error creating ingredient:', error)
    throw error
  }
}

export const updateIngredient = async (id, ingredientData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('ingredients', userMode)
    const docRef = doc(db, collectionName, id)
    await updateDoc(docRef, ingredientData)
    return { id, ...ingredientData }
  } catch (error) {
    console.error('Error updating ingredient:', error)
    throw error
  }
}

export const deleteIngredient = async (id, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('ingredients', userMode)
    await deleteDoc(doc(db, collectionName, id))
  } catch (error) {
    console.error('Error deleting ingredient:', error)
    throw error
  }
}

// Recipes CRUD
export const getRecipes = async (userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('recipes', userMode)
    const q = query(collection(db, collectionName), orderBy('recipeName', 'asc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error getting recipes:', error)
    throw error
  }
}

export const createRecipe = async (recipeData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('recipes', userMode)
    const docRef = await addDoc(collection(db, collectionName), recipeData)
    return { id: docRef.id, ...recipeData }
  } catch (error) {
    console.error('Error creating recipe:', error)
    throw error
  }
}

export const updateRecipe = async (id, recipeData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('recipes', userMode)
    const docRef = doc(db, collectionName, id)
    await updateDoc(docRef, recipeData)
    return { id, ...recipeData }
  } catch (error) {
    console.error('Error updating recipe:', error)
    throw error
  }
}

export const deleteRecipe = async (id, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('recipes', userMode)
    await deleteDoc(doc(db, collectionName, id))
  } catch (error) {
    console.error('Error deleting recipe:', error)
    throw error
  }
}

// OPEX CRUD
export const getOPEX = async (userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('opex', userMode)
    const q = query(collection(db, collectionName), orderBy('expense', 'asc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error getting OPEX:', error)
    throw error
  }
}

export const createOPEX = async (opexData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('opex', userMode)
    const docRef = await addDoc(collection(db, collectionName), opexData)
    return { id: docRef.id, ...opexData }
  } catch (error) {
    console.error('Error creating OPEX:', error)
    throw error
  }
}

export const updateOPEX = async (id, opexData, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('opex', userMode)
    const docRef = doc(db, collectionName, id)
    await updateDoc(docRef, opexData)
    return { id, ...opexData }
  } catch (error) {
    console.error('Error updating OPEX:', error)
    throw error
  }
}

export const deleteOPEX = async (id, userMode = 'admin') => {
  try {
    const collectionName = getCollectionName('opex', userMode)
    await deleteDoc(doc(db, collectionName, id))
  } catch (error) {
    console.error('Error deleting OPEX:', error)
    throw error
  }
}

