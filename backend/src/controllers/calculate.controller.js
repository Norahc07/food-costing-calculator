import { calculateBatchCosts, calculateOrderCosts, calculateDiscount } from '../utils/calculations.js'

export const calculateCosts = async (req, res) => {
  try {
    const {
      ingredients,
      batchSize,
      targetMargin,
      vatRegistered,
      vatPercent,
      batchOtherCosts,
      ordersPerMonth
    } = req.body

    // Calculate batch costs
    const batchCosts = calculateBatchCosts(ingredients, batchOtherCosts)
    
    // Calculate per order costs
    const orderCosts = calculateOrderCosts(
      batchCosts,
      batchSize,
      targetMargin,
      vatRegistered,
      vatPercent
    )

    // Calculate discount
    const discount = calculateDiscount(orderCosts.regularSellingPrice, 20) // 20% for PWD/Senior

    // Calculate monthly revenue and profit
    const monthlyRevenue = orderCosts.regularSellingPrice * ordersPerMonth
    const monthlyProfit = orderCosts.profitPerOrder * ordersPerMonth

    res.json({
      batch: batchCosts,
      order: orderCosts,
      discount,
      monthly: {
        revenue: monthlyRevenue,
        profit: monthlyProfit,
        orders: ordersPerMonth
      }
    })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

