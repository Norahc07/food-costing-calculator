import { useState, useEffect } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { updateRecipe } from '../../services/firestore.js'
import { calculateBatchCosts, calculateOrderCosts, calculateDiscount, formatCurrency } from '../../utils/calculations.js'
import { savePageState, loadPageState } from '../../utils/pageCache.js'
import BatchSettings from './BatchSettings.jsx'
import PerBatchCalc from './PerBatchCalc.jsx'
import PerOrderCalc from './PerOrderCalc.jsx'
import DiscountCalc from './DiscountCalc.jsx'
import Select from '../common/Select.jsx'
import Button from '../common/Button.jsx'

const CostCalculator = () => {
  const { ingredients, recipes, opex, loading, refreshRecipes, userMode } = useApp()
  
  // Load cached state or use defaults
  const cachedState = loadPageState('calculator', {
    selectedRecipe: '',
    batchSettings: {
      batchSize: 10,
      targetMargin: 30,
      vatRegistered: false,
      vatPercent: 12,
      batchOtherCosts: 0
    }
  })

  const [selectedRecipe, setSelectedRecipe] = useState(cachedState.selectedRecipe || '')
  const [selectedIngredients, setSelectedIngredients] = useState([])
  const [batchSettings, setBatchSettings] = useState(cachedState.batchSettings || {
    batchSize: 10,
    targetMargin: 30,
    vatRegistered: false,
    vatPercent: 12,
    batchOtherCosts: 0
  })
  const [calculations, setCalculations] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  // Calculate batch other costs from product expenses for selected recipe
  const batchOtherCosts = selectedRecipe
    ? opex
        .filter(exp => exp.expenseType === 'product' && exp.recipeName === selectedRecipe)
        .reduce((sum, exp) => sum + (parseFloat(exp.amountPerMonth) || 0), 0)
    : 0

  // Update batch settings when product expenses change
  useEffect(() => {
    setBatchSettings(prev => ({
      ...prev,
      batchOtherCosts: batchOtherCosts
    }))
  }, [batchOtherCosts])

  // Filter ingredients by selected recipe
  const recipeIngredients = selectedRecipe
    ? ingredients.filter(ing => ing.recipeName === selectedRecipe)
    : ingredients

  // Get selected recipe data
  const selectedRecipeData = recipes.find(recipe => recipe.recipeName === selectedRecipe)

  // Check if recipe is calculated
  const isRecipeCalculated = selectedRecipeData && 
    selectedRecipeData.sellingPrice > 0 && 
    selectedRecipeData.profitPerOrder > 0

  // Handle save to recipe
  const handleSaveToRecipe = async () => {
    if (!selectedRecipe || !calculations || !selectedRecipeData) {
      alert('Please select a recipe and ensure calculations are complete')
      return
    }

    setSaving(true)
    setSaveSuccess(false)

    try {
      const recipeData = {
        ...selectedRecipeData,
        sellingPrice: calculations.order.regularSellingPrice,
        totalCost: calculations.order.totalCost,
        profitPerOrder: calculations.order.profitPerOrder,
        calculated: true,
        calculatedAt: new Date().toISOString()
      }

      await updateRecipe(selectedRecipeData.id, recipeData, userMode)
      await refreshRecipes()
      
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      alert('Error saving recipe: ' + error.message)
    } finally {
      setSaving(false)
    }
  }

  useEffect(() => {
    if (selectedIngredients.length > 0 && batchSettings.batchSize > 0) {
      const batchCosts = calculateBatchCosts(selectedIngredients, batchSettings.batchOtherCosts || 0)
      const orderCosts = calculateOrderCosts(
        batchCosts,
        batchSettings.batchSize,
        batchSettings.targetMargin,
        batchSettings.vatRegistered,
        batchSettings.vatPercent
      )
      const discount = calculateDiscount(orderCosts.regularSellingPrice, 20)

      setCalculations({
        batch: batchCosts,
        order: orderCosts,
        discount
      })
    } else {
      setCalculations(null)
    }
  }, [selectedIngredients, batchSettings])

  // Save state to cache when it changes
  useEffect(() => {
    savePageState('calculator', {
      selectedRecipe,
      batchSettings
    })
  }, [selectedRecipe, batchSettings])

  // Automatically select all ingredients when recipe is selected
  useEffect(() => {
    if (selectedRecipe) {
      const filteredIngredients = ingredients.filter(ing => ing.recipeName === selectedRecipe)
      if (filteredIngredients.length > 0) {
        // Auto-select all ingredients with default quantity of 1
        const autoSelected = filteredIngredients.map(ing => ({
          ...ing,
          quantity: 1
        }))
        setSelectedIngredients(autoSelected)
      } else {
        setSelectedIngredients([])
      }
    } else {
      setSelectedIngredients([])
    }
  }, [selectedRecipe, ingredients])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading calculator...</p>
          </div>
        </div>
      </div>
    )
  }


  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Cost Calculator</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* Left Column - Settings and Ingredients */}
        <div className="space-y-6">
          {/* Recipe Selection */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Recipe</h2>
            <Select
              label="Recipe Name"
              name="recipe"
              value={selectedRecipe}
              onChange={(e) => setSelectedRecipe(e.target.value)}
              options={[
                { value: '', label: 'All Recipes' },
                ...recipes.map(recipe => ({
                  value: recipe.recipeName,
                  label: recipe.recipeName
                }))
              ]}
            />
            {selectedRecipe && recipeIngredients.length === 0 && (
              <p className="text-sm text-yellow-600 mt-2">
                ⚠️ No ingredients found for this recipe. Add ingredients first.
              </p>
            )}
            {selectedRecipe && recipeIngredients.length > 0 && (
              <div className="mt-2">
                <p className="text-sm text-green-600">
                  ✓ {recipeIngredients.length} ingredient(s) loaded for calculations
                </p>
                {isRecipeCalculated && selectedRecipeData && (
                  <div className="mt-2 p-2 bg-blue-50 border border-blue-200 rounded">
                    <p className="text-sm font-medium text-blue-900 mb-1">
                      ✓ Recipe Already Calculated
                    </p>
                    <div className="text-xs text-blue-700 space-y-0.5">
                      <p>Saved Selling Price: {formatCurrency(selectedRecipeData.sellingPrice || 0)}</p>
                      <p>Saved Total Cost: {formatCurrency(selectedRecipeData.totalCost || 0)}</p>
                      <p>Saved Profit/Order: {formatCurrency(selectedRecipeData.profitPerOrder || 0)}</p>
                    </div>
                    <p className="text-xs text-blue-600 mt-1 italic">
                      Recalculate with current settings to update values
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          <BatchSettings
            settings={batchSettings}
            onChange={setBatchSettings}
          />

          {selectedRecipe && selectedRecipeData && calculations && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Save to Recipe</h3>
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">This will save the calculated values to:</p>
                  <p className="font-semibold text-gray-900">{selectedRecipe}</p>
                  <div className="mt-2 text-xs text-gray-500 space-y-1">
                    <p>Selling Price: ₱{calculations.order.regularSellingPrice.toFixed(2)}</p>
                    <p>Total Cost: ₱{calculations.order.totalCost.toFixed(2)}</p>
                    <p>Profit per Order: ₱{calculations.order.profitPerOrder.toFixed(2)}</p>
                  </div>
                </div>
                <Button
                  onClick={handleSaveToRecipe}
                  disabled={saving || !selectedRecipe}
                  variant="success"
                  className="w-full"
                >
                  {saving ? 'Saving...' : saveSuccess ? '✓ Saved Successfully!' : '💾 Save to Recipe'}
                </Button>
                {saveSuccess && (
                  <p className="text-sm text-green-600 text-center">
                    Recipe updated! You can now use it in Order Simulation.
                  </p>
                )}
              </div>
            </div>
          )}

          {selectedRecipe && recipeIngredients.length === 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <p className="text-sm text-yellow-800">
                No ingredients found for "{selectedRecipe}". Add ingredients to this recipe first to see calculations.
              </p>
            </div>
          )}
        </div>

        {/* Right Column - Calculations */}
        <div className="space-y-6">
          {calculations ? (
            <>
              <PerBatchCalc batchCosts={calculations.batch} />
              <PerOrderCalc orderCosts={calculations.order} />
              <DiscountCalc discount={calculations.discount} />
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-500 text-center">
                {selectedRecipe 
                  ? 'Select a recipe and configure batch settings to see calculations'
                  : 'Select a recipe to see calculations'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default CostCalculator

