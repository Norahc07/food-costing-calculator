/**
 * Page state caching utility using localStorage
 * Persists page state when navigating away and restores when returning
 */

const CACHE_PREFIX = 'foodCosting_'

export const savePageState = (pageName, state) => {
  try {
    localStorage.setItem(`${CACHE_PREFIX}${pageName}`, JSON.stringify(state))
  } catch (error) {
    console.error(`Error saving ${pageName} state:`, error)
  }
}

export const loadPageState = (pageName, defaultValue = null) => {
  try {
    const cached = localStorage.getItem(`${CACHE_PREFIX}${pageName}`)
    return cached ? JSON.parse(cached) : defaultValue
  } catch (error) {
    console.error(`Error loading ${pageName} state:`, error)
    return defaultValue
  }
}

export const clearPageState = (pageName) => {
  try {
    localStorage.removeItem(`${CACHE_PREFIX}${pageName}`)
  } catch (error) {
    console.error(`Error clearing ${pageName} state:`, error)
  }
}

export const clearAllCache = () => {
  try {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith(CACHE_PREFIX)) {
        localStorage.removeItem(key)
      }
    })
  } catch (error) {
    console.error('Error clearing all cache:', error)
  }
}

