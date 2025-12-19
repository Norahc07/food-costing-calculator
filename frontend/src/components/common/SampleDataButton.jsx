import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { insertAllSampleData } from '../../utils/sampleData.js'
import Button from './Button.jsx'

const SampleDataButton = () => {
  const { refreshRecipes, refreshIngredients, userMode } = useApp()
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const handleInsertSampleData = async () => {
    if (!window.confirm('This will add sample recipes and ingredients to your database. Continue?')) {
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      const firestore = await import('../../services/firestore.js')
      
      // Create wrapper functions that pass userMode
      const createRecipeWithMode = async (recipeData) => {
        return firestore.createRecipe(recipeData, userMode)
      }
      
      const createIngredientWithMode = async (ingredientData) => {
        return firestore.createIngredient(ingredientData, userMode)
      }
      
      const results = await insertAllSampleData(
        createRecipeWithMode, 
        createIngredientWithMode
      )
      
      // Refresh data
      await refreshRecipes()
      await refreshIngredients()

      const successMessage = `Sample data inserted successfully!\n\n` +
        `Recipes: ${results.summary.recipesAdded} added, ${results.summary.recipesFailed} failed\n` +
        `Ingredients: ${results.summary.ingredientsAdded} added, ${results.summary.ingredientsFailed} failed`
      
      setMessage({ type: 'success', text: successMessage })
      
      // Clear message after 5 seconds
      setTimeout(() => setMessage(null), 5000)
    } catch (error) {
      setMessage({ type: 'error', text: `Error inserting sample data: ${error.message}` })
      setTimeout(() => setMessage(null), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mb-4">
      <Button
        onClick={handleInsertSampleData}
        disabled={loading}
        variant="outline"
        className="text-sm"
      >
        {loading ? 'Inserting Sample Data...' : '📦 Insert Sample Data'}
      </Button>
      {message && (
        <div className={`mt-2 p-3 rounded-lg ${
          message.type === 'success' 
            ? 'bg-green-50 text-green-800 border border-green-200' 
            : 'bg-red-50 text-red-800 border border-red-200'
        }`}>
          <p className="text-sm whitespace-pre-line">{message.text}</p>
        </div>
      )}
    </div>
  )
}

export default SampleDataButton

