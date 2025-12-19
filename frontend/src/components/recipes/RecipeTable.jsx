import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { deleteRecipe, updateRecipe } from '../../services/firestore.js'
import { formatCurrency } from '../../utils/calculations.js'
import Button from '../common/Button.jsx'
import RecipeForm from './RecipeForm.jsx'
import EditableCell from './EditableCell.jsx'

const RecipeTable = () => {
  const { recipes, refreshRecipes, userMode } = useApp()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingRecipe, setEditingRecipe] = useState(null)

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await deleteRecipe(id, userMode)
        await refreshRecipes()
      } catch (error) {
        alert('Error deleting recipe: ' + error.message)
      }
    }
  }

  const handleEdit = (recipe) => {
    setEditingRecipe(recipe)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingRecipe(null)
  }

  const handleOrdersPerMonthChange = async (recipeId, newValue) => {
    try {
      const recipe = recipes.find(r => r.id === recipeId)
      if (recipe) {
        await updateRecipe(recipeId, {
          ...recipe,
          ordersPerMonth: newValue
        }, userMode)
        await refreshRecipes()
      }
    } catch (error) {
      alert('Error updating orders per month: ' + error.message)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Recipes</h2>
        <Button onClick={() => setIsFormOpen(true)}>
          + Add Recipe
        </Button>
      </div>

      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Recipe Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Selling Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Cost
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Profit/Order
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Orders/Month
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Revenue/Month
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {recipes.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-4 text-center text-gray-500">
                  No recipes added yet. Click "Add Recipe" to get started.
                </td>
              </tr>
            ) : (
              recipes.map((recipe) => {
                const revenuePerMonth = (recipe.sellingPrice || 0) * (recipe.ordersPerMonth || 0)
                const isCalculated = recipe.sellingPrice > 0 && recipe.profitPerOrder > 0
                return (
                  <tr key={recipe.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      <div className="flex items-center space-x-2">
                        <span>{recipe.recipeName}</span>
                        {isCalculated && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                            ✓ Calculated
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(recipe.sellingPrice || 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatCurrency(recipe.totalCost || 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      {formatCurrency(recipe.profitPerOrder || 0)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <EditableCell
                        value={recipe.ordersPerMonth || 0}
                        onSave={(newValue) => handleOrdersPerMonthChange(recipe.id, newValue)}
                        type="number"
                        min="0"
                        step="1"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {formatCurrency(revenuePerMonth)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleEdit(recipe)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(recipe.id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      <RecipeForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        editingRecipe={editingRecipe}
      />
    </div>
  )
}

export default RecipeTable

