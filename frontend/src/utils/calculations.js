/**
 * Calculate unit cost from package price, quantity, and shipping
 * @param {number} packagePrice - Price of the package
 * @param {number} qtyPerPack - Quantity per package
 * @param {number} shippingFee - Shipping fee
 * @returns {number} Unit cost
 */
export const calculateUnitCost = (packagePrice, qtyPerPack, shippingFee = 0) => {
  if (!qtyPerPack || qtyPerPack === 0) return 0
  return (packagePrice + shippingFee) / qtyPerPack
}

/**
 * Format number to currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: PHP)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'PHP') => {
  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount)
}

/**
 * Format number to percentage
 * @param {number} value - Value to format
 * @param {number} decimals - Number of decimal places
 * @returns {string} Formatted percentage
 */
export const formatPercentage = (value, decimals = 2) => {
  return `${parseFloat(value).toFixed(decimals)}%`
}

/**
 * Calculate batch costs
 */
export const calculateBatchCosts = (ingredients, batchOtherCosts = 0) => {
  const batchSubtotal = ingredients.reduce((sum, ing) => {
    return sum + (ing.unitCost * ing.quantity)
  }, 0)

  return {
    batchSubtotal: parseFloat(batchSubtotal.toFixed(2)),
    batchOtherCosts: parseFloat(batchOtherCosts.toFixed(2)),
    batchTotalCost: parseFloat((batchSubtotal + batchOtherCosts).toFixed(2))
  }
}

/**
 * Calculate per order costs
 */
export const calculateOrderCosts = (
  batchCosts,
  batchSize,
  targetMargin,
  vatRegistered,
  vatPercent
) => {
  const subtotal = batchCosts.batchTotalCost / batchSize
  const otherCosts = batchCosts.batchOtherCosts / batchSize
  const totalCost = subtotal + otherCosts

  const priceBeforeVAT = totalCost / (1 - targetMargin / 100)
  const vat = vatRegistered ? priceBeforeVAT * (vatPercent / 100) : 0
  const regularSellingPrice = priceBeforeVAT + vat
  const profitPerOrder = regularSellingPrice - totalCost

  return {
    subtotal: parseFloat(subtotal.toFixed(2)),
    otherCosts: parseFloat(otherCosts.toFixed(2)),
    totalCost: parseFloat(totalCost.toFixed(2)),
    priceBeforeVAT: parseFloat(priceBeforeVAT.toFixed(2)),
    vat: parseFloat(vat.toFixed(2)),
    regularSellingPrice: parseFloat(regularSellingPrice.toFixed(2)),
    profitPerOrder: parseFloat(profitPerOrder.toFixed(2))
  }
}

/**
 * Calculate discount
 */
export const calculateDiscount = (regularPrice, discountPercent = 20) => {
  const discount = regularPrice * (discountPercent / 100)
  const discountedPrice = regularPrice - discount

  return {
    discountPercent: parseFloat(discountPercent.toFixed(2)),
    discount: parseFloat(discount.toFixed(2)),
    discountedPrice: parseFloat(discountedPrice.toFixed(2))
  }
}

