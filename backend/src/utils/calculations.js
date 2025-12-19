/**
 * Calculate batch costs
 * @param {Array} ingredients - Array of ingredient objects with unitCost and quantity
 * @param {number} batchOtherCosts - Other costs for the batch
 * @returns {Object} Batch cost breakdown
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
 * @param {Object} batchCosts - Batch cost object
 * @param {number} batchSize - Number of orders per batch
 * @param {number} targetMargin - Target profit margin percentage
 * @param {boolean} vatRegistered - Whether VAT registered
 * @param {number} vatPercent - VAT percentage
 * @returns {Object} Order cost breakdown
 */
export const calculateOrderCosts = (
  batchCosts,
  batchSize,
  targetMargin,
  vatRegistered,
  vatPercent
) => {
  // Per order costs
  const subtotal = batchCosts.batchTotalCost / batchSize
  const otherCosts = batchCosts.batchOtherCosts / batchSize
  const totalCost = subtotal + otherCosts

  // Calculate price before VAT
  // If target margin is 30%, we want: sellingPrice = totalCost / (1 - 0.30)
  const priceBeforeVAT = totalCost / (1 - targetMargin / 100)

  // Calculate VAT if registered
  const vat = vatRegistered ? priceBeforeVAT * (vatPercent / 100) : 0
  const regularSellingPrice = priceBeforeVAT + vat

  // Calculate profit per order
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
 * @param {number} regularPrice - Regular selling price
 * @param {number} discountPercent - Discount percentage (default 20% for PWD/Senior)
 * @returns {Object} Discount breakdown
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

