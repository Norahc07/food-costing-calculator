import { formatCurrency } from '../../utils/calculations.js'

const PerBatchCalc = ({ batchCosts }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Per Batch</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Batch Subtotal (Ingredients):</span>
          <span className="font-semibold text-gray-900">{formatCurrency(batchCosts.batchSubtotal)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Batch Other Costs:</span>
          <span className="font-semibold text-primary-600">{formatCurrency(batchCosts.batchOtherCosts)}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-lg font-semibold text-gray-900">Batch Total Cost:</span>
          <span className="text-lg font-bold text-primary-600">{formatCurrency(batchCosts.batchTotalCost)}</span>
        </div>
      </div>
    </div>
  )
}

export default PerBatchCalc

