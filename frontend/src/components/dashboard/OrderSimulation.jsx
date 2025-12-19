import { useState, useMemo, useEffect } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { formatCurrency } from '../../utils/calculations.js'
import { savePageState, loadPageState } from '../../utils/pageCache.js'
import Input from '../common/Input.jsx'
import Select from '../common/Select.jsx'

const OrderSimulation = ({ onSimulationChange }) => {
  const { recipes, opex } = useApp()
  
  // Load cached state
  const cachedState = loadPageState('orderSimulation', {
    selectedRecipe: '',
    ordersPerMonth: 100,
    batchSize: 10
  })

  const [selectedRecipe, setSelectedRecipe] = useState(cachedState.selectedRecipe || '')
  const [ordersPerMonth, setOrdersPerMonth] = useState(cachedState.ordersPerMonth || 100)
  const [batchSize, setBatchSize] = useState(cachedState.batchSize || 10)

  // Recipe options for dropdown - only show calculated recipes
  const recipeOptions = useMemo(() => {
    return recipes
      .filter(recipe => {
        // Only show recipes that have been calculated (have selling price and profit)
        return recipe.recipeName && 
               recipe.sellingPrice > 0 && 
               recipe.profitPerOrder > 0
      })
      .map(recipe => ({
        value: recipe.recipeName,
        label: `${recipe.recipeName} ✓`
      }))
  }, [recipes])

  // Get selected recipe data
  const selectedRecipeData = useMemo(() => {
    if (!selectedRecipe) return null
    return recipes.find(recipe => recipe.recipeName === selectedRecipe)
  }, [selectedRecipe, recipes])

  // Calculate monthly OPEX (only general expenses, exclude product expenses)
  const monthlyOPEX = useMemo(() => {
    return opex
      .filter(exp => !exp.expenseType || exp.expenseType === 'general')
      .reduce((sum, expense) => {
        return sum + (parseFloat(expense.amountPerMonth) || 0)
      }, 0)
  }, [opex])

  // Calculate batches per month
  const batchesPerMonth = useMemo(() => {
    if (batchSize > 0 && ordersPerMonth > 0) {
      return Math.ceil(ordersPerMonth / batchSize)
    }
    return 0
  }, [ordersPerMonth, batchSize])

  // Save state to cache
  useEffect(() => {
    savePageState('orderSimulation', {
      selectedRecipe,
      ordersPerMonth,
      batchSize
    })
  }, [selectedRecipe, ordersPerMonth, batchSize])

  // Notify parent component of simulation changes
  useEffect(() => {
    if (onSimulationChange) {
      if (selectedRecipe && selectedRecipeData) {
        // Calculate based on selected recipe
        const recipeGrossRevenue = (selectedRecipeData.sellingPrice || 0) * ordersPerMonth
        const recipeGrossProfit = (selectedRecipeData.profitPerOrder || 0) * ordersPerMonth
        const recipeNetProfit = recipeGrossProfit - monthlyOPEX

        onSimulationChange({
          recipe: selectedRecipe,
          ordersPerMonth,
          batchSize,
          batchesPerMonth,
          grossRevenue: recipeGrossRevenue,
          grossProfit: recipeGrossProfit,
          monthlyOPEX,
          netProfit: recipeNetProfit
        })
      } else {
        // Clear simulation when no recipe selected
        onSimulationChange(null)
      }
    }
  }, [selectedRecipe, ordersPerMonth, batchSize, batchesPerMonth, selectedRecipeData, monthlyOPEX, onSimulationChange])

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Order Simulation</h2>
      
      <div className="mb-6 space-y-4">
        <Select
          label="Select Recipe"
          name="recipe"
          value={selectedRecipe}
          onChange={(e) => setSelectedRecipe(e.target.value)}
          options={recipeOptions}
          required
        />

        {selectedRecipe && selectedRecipeData && (
          <div className="p-3 bg-primary-50 border-l-4 border-primary-500 rounded">
            <p className="text-sm font-medium text-primary-900">
              Simulating: <span className="text-primary-600 font-semibold">{selectedRecipe}</span>
            </p>
            <div className="mt-2 text-xs text-primary-700 space-y-1">
              <p>Selling Price: {formatCurrency(selectedRecipeData.sellingPrice || 0)}</p>
              <p>Profit per Order: {formatCurrency(selectedRecipeData.profitPerOrder || 0)}</p>
              <p>Total Cost: {formatCurrency(selectedRecipeData.totalCost || 0)}</p>
              <p>Current Orders/Month: {selectedRecipeData.ordersPerMonth || 0}</p>
            </div>
          </div>
        )}

        {recipeOptions.length === 0 && (
          <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded">
            <p className="text-sm text-yellow-800">
              ⚠️ No calculated recipes available. Use the Calculator to calculate recipes first.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Batch Size"
            type="number"
            name="batchSize"
            value={batchSize}
            onChange={(e) => setBatchSize(parseFloat(e.target.value) || 0)}
            placeholder="10"
            min="1"
            disabled={!selectedRecipe}
          />

          <Input
            label="Orders per Month"
            type="number"
            name="ordersPerMonth"
            value={ordersPerMonth}
            onChange={(e) => setOrdersPerMonth(parseFloat(e.target.value) || 0)}
            placeholder="100"
            min="0"
            disabled={!selectedRecipe}
          />
        </div>

        {selectedRecipe && batchSize > 0 && ordersPerMonth > 0 && (
          <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm font-medium text-blue-900">
              Batches per Month: <span className="font-semibold text-blue-600">{batchesPerMonth}</span>
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Calculation: {ordersPerMonth} orders ÷ {batchSize} orders/batch = {batchesPerMonth} batches
            </p>
          </div>
        )}

        <p className="text-sm text-gray-500">
          {selectedRecipe 
            ? 'Adjust batch size and orders per month to simulate different scenarios'
            : 'Select a recipe first to run simulation'
          }
        </p>
      </div>

      {!selectedRecipe && (
        <div className="text-center py-8 text-gray-500">
          <p>Please select a recipe to run simulation</p>
        </div>
      )}
    </div>
  )
}

export default OrderSimulation

