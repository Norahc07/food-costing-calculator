import { formatCurrency } from '../../utils/calculations.js'

const PerOrderCalc = ({ orderCosts }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Per Order</h2>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Subtotal (Ingredients):</span>
          <span className="font-semibold text-gray-900">{formatCurrency(orderCosts.subtotal)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Other Costs:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(orderCosts.otherCosts)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Total Cost:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(orderCosts.totalCost)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Price Before VAT:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(orderCosts.priceBeforeVAT)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">VAT:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(orderCosts.vat)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b border-primary-200 bg-primary-50 px-3 py-2 rounded">
          <span className="text-lg font-semibold text-gray-900">Regular Selling Price:</span>
          <span className="text-lg font-bold text-primary-600">{formatCurrency(orderCosts.regularSellingPrice)}</span>
        </div>
        <div className="flex justify-between items-center py-2">
          <span className="text-lg font-semibold text-green-700">Profit per Order:</span>
          <span className="text-lg font-bold text-green-600">{formatCurrency(orderCosts.profitPerOrder)}</span>
        </div>
      </div>
    </div>
  )
}

export default PerOrderCalc

