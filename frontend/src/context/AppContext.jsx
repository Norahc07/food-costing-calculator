import { createContext, useContext, useState, useEffect } from 'react'
import { getIngredients, getRecipes, getOPEX } from '../services/firestore.js'
import { loadPageState, savePageState } from '../utils/pageCache.js'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  // Load user mode from cache or default to null (landing page)
  // IMPORTANT: Only load from cache if it's a valid value
  const cachedUserMode = loadPageState('userMode', null)
  // Strictly validate userMode - only allow 'guest', 'admin', or null
  // Clear cache if invalid value found
  let validatedUserMode = null
  if (cachedUserMode === 'guest' || cachedUserMode === 'admin') {
    validatedUserMode = cachedUserMode
  } else if (cachedUserMode) {
    // Invalid cache value - clear it
    localStorage.removeItem('foodCosting_userMode')
    validatedUserMode = null
  }
  
  const [userMode, setUserModeState] = useState(validatedUserMode) // 'guest', 'admin', or null
  
  const [ingredients, setIngredients] = useState([])
  const [recipes, setRecipes] = useState([])
  const [opex, setOPEX] = useState([])
  const [loading, setLoading] = useState(true)

  // Save user mode to cache when it changes
  const setUserMode = (mode) => {
    // Validate mode - only allow 'guest', 'admin', or null
    const validatedMode = (mode === 'guest' || mode === 'admin') ? mode : null
    setUserModeState(validatedMode)
    savePageState('userMode', validatedMode)
  }

  // Load data from Firestore based on user mode
  useEffect(() => {
    if (!userMode) {
      // Don't load data if user hasn't selected a mode yet
      setLoading(false)
      return
    }

    const loadData = async () => {
      try {
        setLoading(true)
        const [ingredientsData, recipesData, opexData] = await Promise.all([
          getIngredients(null, userMode).catch(err => {
            console.error('Error loading ingredients:', err)
            return []
          }),
          getRecipes(userMode).catch(err => {
            console.error('Error loading recipes:', err)
            return []
          }),
          getOPEX(userMode).catch(err => {
            console.error('Error loading OPEX:', err)
            return []
          })
        ])
        setIngredients(ingredientsData || [])
        setRecipes(recipesData || [])
        setOPEX(opexData || [])
      } catch (error) {
        console.error('Error loading data:', error)
        // Set empty arrays on error to prevent crashes
        setIngredients([])
        setRecipes([])
        setOPEX([])
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [userMode])

  const refreshIngredients = async () => {
    if (!userMode) return
    const data = await getIngredients(null, userMode)
    setIngredients(data)
  }

  const refreshRecipes = async () => {
    if (!userMode) return
    const data = await getRecipes(userMode)
    setRecipes(data)
  }

  const refreshOPEX = async () => {
    if (!userMode) return
    const data = await getOPEX(userMode)
    setOPEX(data)
  }

  const value = {
    ingredients,
    recipes,
    opex,
    loading,
    userMode,
    setUserMode,
    refreshIngredients,
    refreshRecipes,
    refreshOPEX,
    setIngredients,
    setRecipes,
    setOPEX
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

