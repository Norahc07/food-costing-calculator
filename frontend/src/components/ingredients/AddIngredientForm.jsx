import { useState, useEffect } from 'react'
import { createIngredient, updateIngredient } from '../../services/firestore.js'
import { useApp } from '../../context/AppContext.jsx'
import { calculateUnitCost } from '../../utils/calculations.js'
import Modal from '../common/Modal.jsx'
import Input from '../common/Input.jsx'
import Select from '../common/Select.jsx'
import Button from '../common/Button.jsx'

// Common units for food ingredients
const UNIT_OPTIONS = [
  { value: 'kg', label: 'Kilogram (kg)' },
  { value: 'g', label: 'Gram (g)' },
  { value: 'L', label: 'Liter (L)' },
  { value: 'ml', label: 'Milliliter (ml)' },
  { value: 'pcs', label: 'Pieces (pcs)' },
  { value: 'box', label: 'Box' },
  { value: 'pack', label: 'Pack' },
  { value: 'bottle', label: 'Bottle' },
  { value: 'can', label: 'Can' },
  { value: 'cup', label: 'Cup' },
  { value: 'tbsp', label: 'Tablespoon (tbsp)' },
  { value: 'tsp', label: 'Teaspoon (tsp)' },
  { value: 'oz', label: 'Ounce (oz)' },
  { value: 'lb', label: 'Pound (lb)' },
  { value: 'custom', label: 'Custom Unit' }
]

const AddIngredientForm = ({ isOpen, onClose, editingIngredient, selectedRecipe }) => {
  const { refreshIngredients, userMode } = useApp()
  const [formData, setFormData] = useState({
    recipeName: '',
    ingredient: '',
    supplier: '',
    packagePrice: '',
    qtyPerPack: '',
    shippingFee: '',
    unit: ''
  })
  const [customUnit, setCustomUnit] = useState('')
  const [unitCost, setUnitCost] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (editingIngredient) {
      const unit = editingIngredient.unit || ''
      const isCustomUnit = !UNIT_OPTIONS.find(opt => opt.value === unit)
      
      setFormData({
        recipeName: editingIngredient.recipeName || '',
        ingredient: editingIngredient.ingredient || '',
        supplier: editingIngredient.supplier || '',
        packagePrice: editingIngredient.packagePrice || '',
        qtyPerPack: editingIngredient.qtyPerPack || '',
        shippingFee: editingIngredient.shippingFee || '',
        unit: isCustomUnit ? 'custom' : (unit || '')
      })
      setCustomUnit(isCustomUnit ? unit : '')
    } else {
      setFormData({
        recipeName: selectedRecipe || '',
        ingredient: '',
        supplier: '',
        packagePrice: '',
        qtyPerPack: '',
        shippingFee: '',
        unit: ''
      })
      setCustomUnit('')
    }
  }, [editingIngredient, isOpen, selectedRecipe])

  useEffect(() => {
    const packagePrice = parseFloat(formData.packagePrice) || 0
    const qtyPerPack = parseFloat(formData.qtyPerPack) || 0
    const shippingFee = parseFloat(formData.shippingFee) || 0
    
    if (qtyPerPack > 0) {
      const cost = calculateUnitCost(packagePrice, qtyPerPack, shippingFee)
      setUnitCost(cost)
    } else {
      setUnitCost(0)
    }
  }, [formData.packagePrice, formData.qtyPerPack, formData.shippingFee])

  const getFinalUnit = () => {
    if (formData.unit === 'custom') {
      return customUnit || ''
    }
    return formData.unit || ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleUnitChange = (e) => {
    const { value } = e.target
    setFormData(prev => ({
      ...prev,
      unit: value
    }))
    if (value !== 'custom') {
      setCustomUnit('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      if (!formData.recipeName) {
        alert('Recipe name is required')
        setLoading(false)
        return
      }

      const finalUnit = getFinalUnit()
      
      if (formData.unit === 'custom' && !customUnit.trim()) {
        alert('Please enter a custom unit name')
        setLoading(false)
        return
      }

      const ingredientData = {
        recipeName: formData.recipeName,
        ingredient: formData.ingredient,
        supplier: formData.supplier,
        packagePrice: parseFloat(formData.packagePrice) || 0,
        qtyPerPack: parseFloat(formData.qtyPerPack) || 0,
        shippingFee: parseFloat(formData.shippingFee) || 0,
        unit: finalUnit,
        unitCost: unitCost
      }

      if (editingIngredient) {
        await updateIngredient(editingIngredient.id, ingredientData, userMode)
      } else {
        await createIngredient(ingredientData, userMode)
      }

      await refreshIngredients()
      onClose()
    } catch (error) {
      alert('Error saving ingredient: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={editingIngredient ? 'Edit Ingredient' : 'Add New Ingredient'}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {selectedRecipe && !editingIngredient && (
          <div className="p-3 bg-primary-50 border-l-4 border-primary-500 rounded">
            <p className="text-sm font-medium text-primary-900">
              Recipe: <span className="text-primary-600">{selectedRecipe}</span>
            </p>
          </div>
        )}

        <Input
          label="Ingredient Name"
          name="ingredient"
          value={formData.ingredient}
          onChange={handleChange}
          placeholder="e.g., Flour, Sugar, Oil"
          required
        />

        <Input
          label="Supplier"
          name="supplier"
          value={formData.supplier}
          onChange={handleChange}
          placeholder="Supplier name"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Package Price"
            type="number"
            name="packagePrice"
            value={formData.packagePrice}
            onChange={handleChange}
            placeholder="0.00"
            required
            step="0.01"
          />

          <Input
            label="QTY per Pack"
            type="number"
            name="qtyPerPack"
            value={formData.qtyPerPack}
            onChange={handleChange}
            placeholder="0"
            required
            step="0.01"
          />
        </div>

        <Input
          label="Shipping Fee"
          type="number"
          name="shippingFee"
          value={formData.shippingFee}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
        />

        <Select
          label="Unit"
          name="unit"
          value={formData.unit}
          onChange={handleUnitChange}
          options={UNIT_OPTIONS}
        />

        {formData.unit === 'custom' && (
          <Input
            label="Custom Unit Name"
            name="customUnit"
            value={customUnit}
            onChange={(e) => setCustomUnit(e.target.value)}
            placeholder="e.g., bundle, sheet, roll"
            required
          />
        )}

        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-sm text-gray-600">Calculated Unit Cost:</p>
          <p className="text-lg font-semibold text-gray-900">
            ₱{unitCost.toFixed(2)} / {getFinalUnit() || 'unit'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Formula: (Package Price + Shipping Fee) ÷ QTY per Pack
          </p>
        </div>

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
            disabled={loading || !formData.ingredient || !formData.packagePrice || !formData.qtyPerPack}
          >
            {loading ? 'Saving...' : editingIngredient ? 'Update' : 'Add Ingredient'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default AddIngredientForm

