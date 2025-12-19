import { useState, useEffect } from 'react'
import { createRecipe, updateRecipe } from '../../services/firestore.js'
import { useApp } from '../../context/AppContext.jsx'
import Modal from '../common/Modal.jsx'
import Input from '../common/Input.jsx'
import Button from '../common/Button.jsx'

const RecipeForm = ({ isOpen, onClose, editingRecipe }) => {
  const { refreshRecipes, userMode } = useApp()
  const [formData, setFormData] = useState({
    recipeName: ''
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (editingRecipe) {
      setFormData({
        recipeName: editingRecipe.recipeName || ''
      })
    } else {
      setFormData({
        recipeName: ''
      })
    }
  }, [editingRecipe, isOpen])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const recipeData = {
        recipeName: formData.recipeName.trim(),
        sellingPrice: editingRecipe?.sellingPrice || 0,
        totalCost: editingRecipe?.totalCost || 0,
        profitPerOrder: editingRecipe?.profitPerOrder || 0,
        ordersPerMonth: editingRecipe?.ordersPerMonth || 0
      }

      if (editingRecipe) {
        await updateRecipe(editingRecipe.id, recipeData, userMode)
      } else {
        await createRecipe(recipeData, userMode)
      }

      await refreshRecipes()
      onClose()
    } catch (error) {
      alert('Error saving recipe: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingRecipe ? 'Edit Recipe' : 'Add New Recipe'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Recipe Name"
          name="recipeName"
          value={formData.recipeName}
          onChange={handleChange}
          placeholder="e.g., Chocolate Cake, Pizza Margherita"
          required
        />

        <p className="text-sm text-gray-500">
          Note: Selling price, total cost, and profit will be calculated automatically from the calculator.
        </p>

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={loading || !formData.recipeName.trim()}
          >
            {loading ? 'Saving...' : editingRecipe ? 'Update Recipe' : 'Add Recipe'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default RecipeForm

