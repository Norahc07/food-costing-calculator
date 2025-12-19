import { useState, useEffect, useMemo } from 'react'
import { createOPEX, updateOPEX } from '../../services/firestore.js'
import { useApp } from '../../context/AppContext.jsx'
import Modal from '../common/Modal.jsx'
import Input from '../common/Input.jsx'
import Select from '../common/Select.jsx'
import Button from '../common/Button.jsx'

const OPEXForm = ({ isOpen, onClose, editingOPEX }) => {
  const { refreshOPEX, recipes } = useApp()
  const [formData, setFormData] = useState({
    expense: '',
    amountPerMonth: '',
    expenseType: 'general',
    recipeName: ''
  })

  // Recipe options for product expenses
  const recipeOptions = useMemo(() => {
    return recipes
      .filter(recipe => recipe.recipeName)
      .map(recipe => ({
        value: recipe.recipeName,
        label: recipe.recipeName
      }))
  }, [recipes])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (editingOPEX) {
      setFormData({
        expense: editingOPEX.expense || '',
        amountPerMonth: editingOPEX.amountPerMonth || '',
        expenseType: editingOPEX.expenseType || 'general',
        recipeName: editingOPEX.recipeName || ''
      })
    } else {
      setFormData({
        expense: '',
        amountPerMonth: '',
        expenseType: 'general',
        recipeName: ''
      })
    }
  }, [editingOPEX, isOpen])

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
      const opexData = {
        expense: formData.expense,
        amountPerMonth: parseFloat(formData.amountPerMonth) || 0,
        expenseType: formData.expenseType,
        recipeName: formData.expenseType === 'product' ? formData.recipeName : ''
      }

      if (editingOPEX) {
        await updateOPEX(editingOPEX.id, opexData)
      } else {
        await createOPEX(opexData)
      }

      await refreshOPEX()
      onClose()
    } catch (error) {
      alert('Error saving expense: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingOPEX ? 'Edit Operating Expense' : 'Add New Operating Expense'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Select
          label="Expense Type"
          name="expenseType"
          value={formData.expenseType}
          onChange={handleChange}
          options={[
            { value: 'general', label: 'General OPEX (Rent, Utilities, Salaries, etc.)' },
            { value: 'product', label: 'Product Expenses (Packaging, Labels, etc.)' }
          ]}
          required
        />

        {formData.expenseType === 'product' && (
          <Select
            label="Recipe"
            name="recipeName"
            value={formData.recipeName}
            onChange={handleChange}
            options={recipeOptions}
            required
          />
        )}

        <Input
          label={formData.expenseType === 'product' ? 'Product Expense Name' : 'Operating Expense Name'}
          name="expense"
          value={formData.expense}
          onChange={handleChange}
          placeholder={formData.expenseType === 'product' ? 'e.g., Packaging, Labels, Containers' : 'e.g., Rent, Utilities, Salaries, Marketing'}
          required
        />

        <Input
          label="Amount per Month"
          type="number"
          name="amountPerMonth"
          value={formData.amountPerMonth}
          onChange={handleChange}
          placeholder="0.00"
          required
          step="0.01"
          min="0"
        />

        {formData.expenseType === 'product' && (
          <p className="text-xs text-gray-500">
            This expense will be included in Batch Other Costs for {formData.recipeName || 'selected recipe'}.
          </p>
        )}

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
            disabled={loading || !formData.expense || !formData.amountPerMonth || (formData.expenseType === 'product' && !formData.recipeName)}
          >
            {loading ? 'Saving...' : editingOPEX ? 'Update Expense' : 'Add Expense'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default OPEXForm

