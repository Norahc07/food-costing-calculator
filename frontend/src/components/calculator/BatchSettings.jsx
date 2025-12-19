import Input from '../common/Input.jsx'

const BatchSettings = ({ settings, onChange }) => {
  const handleChange = (field, value) => {
    onChange(prev => ({
      ...prev,
      [field]: field === 'vatRegistered' ? value : (field === 'vatPercent' || field === 'targetMargin' || field === 'batchSize') 
        ? parseFloat(value) || 0 
        : parseFloat(value) || 0
    }))
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Batch Settings</h2>
      <div className="space-y-4">
        <Input
          label="Batch Size"
          type="number"
          value={settings.batchSize}
          onChange={(e) => handleChange('batchSize', e.target.value)}
          placeholder="10"
          required
          min="1"
        />

        <Input
          label="Target Margin (%)"
          type="number"
          value={settings.targetMargin}
          onChange={(e) => handleChange('targetMargin', e.target.value)}
          placeholder="30"
          required
          min="0"
          max="100"
          step="0.1"
        />

        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="vatRegistered"
            checked={settings.vatRegistered}
            onChange={(e) => handleChange('vatRegistered', e.target.checked)}
            className="w-4 h-4 text-primary-600 rounded"
          />
          <label htmlFor="vatRegistered" className="text-sm font-medium text-gray-700">
            VAT-Registered?
          </label>
        </div>

        {settings.vatRegistered && (
          <Input
            label="VAT %"
            type="number"
            value={settings.vatPercent}
            onChange={(e) => handleChange('vatPercent', e.target.value)}
            placeholder="12"
            min="0"
            max="100"
            step="0.1"
          />
        )}

        <div className="p-3 bg-primary-50 border-l-4 border-primary-500 rounded">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Batch Other Costs (from Product Expenses)
          </label>
          <p className="text-lg font-semibold text-primary-600">
            ₱{settings.batchOtherCosts?.toFixed(2) || '0.00'}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Calculated from Product Expenses in OPEX page
          </p>
        </div>
      </div>
    </div>
  )
}

export default BatchSettings

