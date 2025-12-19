import { useState, useMemo, useEffect } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { deleteIngredient } from '../../services/firestore.js'
import { formatCurrency } from '../../utils/calculations.js'
import { savePageState, loadPageState } from '../../utils/pageCache.js'
import Button from '../common/Button.jsx'
import Select from '../common/Select.jsx'
import AddIngredientForm from './AddIngredientForm.jsx'

const IngredientsTable = () => {
  const { ingredients, recipes, refreshIngredients, loading, userMode } = useApp()
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingIngredient, setEditingIngredient] = useState(null)
  
  // Load cached selected recipe
  const cachedState = loadPageState('ingredients', { selectedRecipe: '' })
  const [selectedRecipe, setSelectedRecipe] = useState(cachedState.selectedRecipe || '')
  
  // Save selected recipe to cache
  useEffect(() => {
    savePageState('ingredients', { selectedRecipe })
  }, [selectedRecipe])

  // Filter ingredients by selected recipe
  const filteredIngredients = useMemo(() => {
    if (!selectedRecipe) {
      return []
    }
    return ingredients.filter(ing => ing.recipeName === selectedRecipe)
  }, [ingredients, selectedRecipe])

  // Recipe options for dropdown
  const recipeOptions = useMemo(() => {
    if (!recipes || recipes.length === 0) {
      return []
    }
    return recipes
      .filter(recipe => recipe.recipeName) // Filter out recipes without names
      .map(recipe => ({
        value: recipe.recipeName,
        label: recipe.recipeName
      }))
  }, [recipes])


  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this ingredient?')) {
      try {
        await deleteIngredient(id, userMode)
        await refreshIngredients()
      } catch (error) {
        alert('Error deleting ingredient: ' + error.message)
      }
    }
  }

  const handleEdit = (ingredient) => {
    setEditingIngredient(ingredient)
    setIsFormOpen(true)
  }

  const handleCloseForm = () => {
    setIsFormOpen(false)
    setEditingIngredient(null)
  }

  const handleAddIngredient = () => {
    if (!selectedRecipe) {
      alert('Please select a recipe first')
      return
    }
    setIsFormOpen(true)
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading ingredients...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Ingredients</h2>
        
        {/* Recipe Selection, Displayed Recipe, and Add Button in one line */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-4 mb-4">
          {/* Recipe Selection */}
          <div className="flex-1 min-w-[200px]">
            <Select
              label="Select Recipe"
              name="recipeSelect"
              value={selectedRecipe}
              onChange={(e) => {
                setSelectedRecipe(e.target.value)
              }}
              options={recipeOptions}
              required
            />
          </div>

          {/* Recipe Heading - Always show but with conditional content */}
          <div className={`flex-1 p-3 border-l-4 rounded transition-all ${selectedRecipe ? 'bg-primary-50 border-primary-500' : 'bg-gray-50 border-gray-300'}`}>
            <p className={`text-sm font-medium ${selectedRecipe ? 'text-primary-900' : 'text-gray-500'}`}>
              {selectedRecipe ? (
                <>Recipe: <span className="text-primary-600 font-semibold">{selectedRecipe}</span></>
              ) : (
                'No recipe selected'
              )}
            </p>
          </div>

          {/* Add Ingredient Button */}
          <div className="w-full sm:w-auto">
            <Button 
              onClick={handleAddIngredient}
              disabled={!selectedRecipe || recipeOptions.length === 0}
              className="w-full sm:w-auto"
            >
              + Add Ingredient
            </Button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto -mx-6 sm:mx-0">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Ingredient
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Supplier
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Package Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                QTY per Pack
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Shipping Fee
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Unit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Unit Cost
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {!selectedRecipe ? (
              <tr>
                <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                  Please select a recipe to view or add ingredients.
                </td>
              </tr>
            ) : filteredIngredients.length === 0 ? (
              <tr>
                <td colSpan="8" className="px-6 py-4 text-center text-gray-500">
                  No ingredients added for "{selectedRecipe}" yet. Click "Add Ingredient" to get started.
                </td>
              </tr>
            ) : (
              filteredIngredients.map((ingredient) => (
                <tr key={ingredient.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {ingredient.ingredient}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {ingredient.supplier || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatCurrency(ingredient.packagePrice || 0)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {ingredient.qtyPerPack || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {formatCurrency(ingredient.shippingFee || 0)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {ingredient.unit || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                    {formatCurrency(ingredient.unitCost || 0)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(ingredient)}
                        className="text-primary-600 hover:text-primary-900"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(ingredient.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddIngredientForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        editingIngredient={editingIngredient}
        selectedRecipe={selectedRecipe}
      />
    </div>
  )
}

export default IngredientsTable

