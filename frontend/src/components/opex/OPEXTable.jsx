import { useState } from 'react'
import { useApp } from '../../context/AppContext.jsx'
import { deleteOPEX } from '../../services/firestore.js'
import { formatCurrency } from '../../utils/calculations.js'
import Button from '../common/Button.jsx'
import GeneralOPEXForm from './GeneralOPEXForm.jsx'
import ProductExpenseForm from './ProductExpenseForm.jsx'

const OPEXTable = () => {
  const { opex, refreshOPEX, userMode } = useApp()
  const [isGeneralFormOpen, setIsGeneralFormOpen] = useState(false)
  const [isProductFormOpen, setIsProductFormOpen] = useState(false)
  const [editingOPEX, setEditingOPEX] = useState(null)

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        await deleteOPEX(id, userMode)
        await refreshOPEX()
      } catch (error) {
        alert('Error deleting expense: ' + error.message)
      }
    }
  }

  const handleEdit = (expense) => {
    setEditingOPEX(expense)
    if (expense.expenseType === 'product') {
      setIsProductFormOpen(true)
    } else {
      setIsGeneralFormOpen(true)
    }
  }

  const handleCloseGeneralForm = () => {
    setIsGeneralFormOpen(false)
    setEditingOPEX(null)
  }

  const handleCloseProductForm = () => {
    setIsProductFormOpen(false)
    setEditingOPEX(null)
  }

  // Separate general and product expenses
  const generalOPEX = opex.filter(exp => !exp.expenseType || exp.expenseType === 'general')
  const productExpenses = opex.filter(exp => exp.expenseType === 'product')
  
  // Group general expenses by recipe
  const generalOPEXByRecipe = generalOPEX.reduce((acc, exp) => {
    const recipeName = exp.recipeName || 'Unassigned'
    if (!acc[recipeName]) {
      acc[recipeName] = []
    }
    acc[recipeName].push(exp)
    return acc
  }, {})

  // Group product expenses by recipe
  const productExpensesByRecipe = productExpenses.reduce((acc, exp) => {
    const recipeName = exp.recipeName || 'Unassigned'
    if (!acc[recipeName]) {
      acc[recipeName] = []
    }
    acc[recipeName].push(exp)
    return acc
  }, {})

  const totalGeneralOPEX = generalOPEX.reduce((sum, expense) => {
    return sum + (parseFloat(expense.amountPerMonth) || 0)
  }, 0)

  const totalProductExpenses = productExpenses.reduce((sum, expense) => {
    return sum + (parseFloat(expense.amountPerMonth) || 0)
  }, 0)

  const totalOPEX = totalGeneralOPEX + totalProductExpenses

  return (
    <div className="space-y-6">
      {/* General OPEX Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">General Operating Expenses</h2>
            <p className="text-sm text-gray-500 mt-1">Total Monthly OPEX: <span className="font-semibold text-gray-900">{formatCurrency(totalGeneralOPEX)}</span></p>
          </div>
          <Button onClick={() => {
            setEditingOPEX(null)
            setIsGeneralFormOpen(true)
          }}>
            + Add Expense
          </Button>
        </div>

        {Object.keys(generalOPEXByRecipe).length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No general expenses added yet. Click "Add Expense" to get started.</p>
          </div>
        ) : (
          Object.keys(generalOPEXByRecipe).map((recipeName) => {
            const recipeExpenses = generalOPEXByRecipe[recipeName]
            const recipeTotal = recipeExpenses.reduce((sum, exp) => sum + (parseFloat(exp.amountPerMonth) || 0), 0)
            
            return (
              <div key={recipeName} className="mb-6 last:mb-0">
                <h3 className="text-xl font-semibold text-primary-700 mb-4 flex items-center">
                  <span className="mr-2">{recipeName}</span>
                  <span className="text-sm font-medium text-primary-600">({formatCurrency(recipeTotal)})</span>
                </h3>
                <div className="overflow-x-auto -mx-6 sm:mx-0">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Operating Expenses (OPEX)
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Amount per Month
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recipeExpenses.map((expense) => (
                        <tr key={expense.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {expense.expense}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                            {formatCurrency(expense.amountPerMonth || 0)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(expense)}
                                className="text-primary-600 hover:text-primary-900"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(expense.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Product Expenses Section */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Product Expenses (Batch Other Costs)</h2>
            <p className="text-sm text-gray-500 mt-1">Total Batch Other Costs: <span className="font-semibold text-primary-600">{formatCurrency(totalProductExpenses)}</span></p>
            <p className="text-xs text-gray-400 mt-1">These expenses are applied per batch in the calculator</p>
          </div>
          <Button onClick={() => {
            setEditingOPEX(null)
            setIsProductFormOpen(true)
          }}>
            + Add Product Expense
          </Button>
        </div>

        {Object.keys(productExpensesByRecipe).length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No product expenses added yet. Click "Add Product Expense" to get started.</p>
          </div>
        ) : (
          Object.keys(productExpensesByRecipe).map((recipeName) => {
            const recipeExpenses = productExpensesByRecipe[recipeName]
            const recipeTotal = recipeExpenses.reduce((sum, exp) => sum + (parseFloat(exp.amountPerMonth) || 0), 0)
            
            return (
              <div key={recipeName} className="mb-6 last:mb-0">
                <h3 className="text-xl font-semibold text-primary-700 mb-4 flex items-center">
                  <span className="mr-2">{recipeName}</span>
                  <span className="text-sm font-medium text-primary-600">({formatCurrency(recipeTotal)})</span>
                </h3>
                <div className="overflow-x-auto -mx-6 sm:mx-0">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Product Expenses
                        </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Amount per Month
                </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {recipeExpenses.map((expense) => (
                        <tr key={expense.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {expense.expense}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-primary-600">
                            {formatCurrency(expense.amountPerMonth || 0)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleEdit(expense)}
                                className="text-primary-600 hover:text-primary-900"
                              >
                                Edit
                              </button>
                              <button
                                onClick={() => handleDelete(expense.id)}
                                className="text-red-600 hover:text-red-900"
                              >
                                Delete
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })
        )}
      </div>

      <GeneralOPEXForm
        isOpen={isGeneralFormOpen}
        onClose={handleCloseGeneralForm}
        editingOPEX={editingOPEX}
      />

      <ProductExpenseForm
        isOpen={isProductFormOpen}
        onClose={handleCloseProductForm}
        editingOPEX={editingOPEX}
      />
    </div>
  )
}

export default OPEXTable

