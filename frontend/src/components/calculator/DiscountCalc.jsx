import { formatCurrency, formatPercentage } from '../../utils/calculations.js'

const DiscountCalc = ({ discount }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 border-2 border-yellow-200">
      <h2 className="text-xl font-semibold text-gray-900 mb-2">With Discount (PWD/Senior)</h2>
      <p className="text-sm text-gray-500 mb-4">20% discount applied</p>
      <div className="space-y-3">
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Discount %:</span>
          <span className="font-semibold text-gray-900">{formatPercentage(discount.discountPercent)}</span>
        </div>
        <div className="flex justify-between items-center py-2 border-b">
          <span className="text-gray-600">Discount:</span>
          <span className="font-semibold text-gray-900">{formatCurrency(discount.discount)}</span>
        </div>
        <div className="flex justify-between items-center py-2 bg-yellow-50 px-3 py-2 rounded">
          <span className="text-lg font-semibold text-gray-900">Discounted Price:</span>
          <span className="text-lg font-bold text-yellow-700">{formatCurrency(discount.discountedPrice)}</span>
        </div>
      </div>
    </div>
  )
}

export default DiscountCalc

