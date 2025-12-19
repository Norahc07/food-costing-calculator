import { useState } from 'react'
import { useApp } from '../context/AppContext.jsx'
import StatCard from '../components/dashboard/StatCard.jsx'
import OrderSimulation from '../components/dashboard/OrderSimulation.jsx'

const DashboardPage = () => {
  const { recipes, opex, loading } = useApp()
  const [simulationData, setSimulationData] = useState(null)

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  // Calculate totals - use simulation data if available, otherwise use actual recipe data
  const grossRevenue = simulationData 
    ? simulationData.grossRevenue
    : recipes.reduce((sum, recipe) => {
        return sum + ((recipe.sellingPrice || 0) * (recipe.ordersPerMonth || 0))
      }, 0)

  const grossProfit = simulationData
    ? simulationData.grossProfit
    : recipes.reduce((sum, recipe) => {
        return sum + ((recipe.profitPerOrder || 0) * (recipe.ordersPerMonth || 0))
      }, 0)

  // Only use general OPEX (exclude product expenses)
  const monthlyOPEX = simulationData
    ? simulationData.monthlyOPEX
    : opex
        .filter(exp => !exp.expenseType || exp.expenseType === 'general')
        .reduce((sum, expense) => {
          return sum + (parseFloat(expense.amountPerMonth) || 0)
        }, 0)

  const netProfit = simulationData
    ? simulationData.netProfit
    : grossProfit - monthlyOPEX

  const handleSimulationChange = (data) => {
    if (data) {
      setSimulationData(data)
    } else {
      setSimulationData(null)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-8">
        <StatCard
          title="Gross Revenue"
          value={grossRevenue}
          color="primary"
          icon="💰"
          subtitle={simulationData ? `Simulation: ${simulationData.recipe} (${simulationData.ordersPerMonth} orders, ${simulationData.batchesPerMonth || 0} batches)` : "Total revenue from all recipes"}
        />
        <StatCard
          title="Gross Profit"
          value={grossProfit}
          color="green"
          icon="📈"
          subtitle={simulationData ? `Simulation: ${simulationData.recipe}` : "Profit before OPEX"}
        />
        <StatCard
          title="Monthly OPEX"
          value={monthlyOPEX}
          color="red"
          icon="💸"
          subtitle="Total operating expenses"
        />
        <StatCard
          title="Net Profit"
          value={netProfit}
          color={netProfit >= 0 ? 'green' : 'red'}
          icon="💵"
          subtitle={simulationData ? (netProfit >= 0 ? "✓ Profitable" : "✗ Not Profitable") : "Final profit after expenses"}
        />
      </div>

      {/* Order Simulation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <OrderSimulation onSimulationChange={handleSimulationChange} />
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Summary</h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Recipes:</span>
              <span className="font-semibold text-gray-900">{recipes.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Expenses:</span>
              <span className="font-semibold text-gray-900">{opex.length}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Profit Margin:</span>
              <span className="font-semibold text-gray-900">
                {grossRevenue > 0 ? ((grossProfit / grossRevenue) * 100).toFixed(2) : 0}%
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">OPEX Ratio:</span>
              <span className="font-semibold text-gray-900">
                {grossRevenue > 0 ? ((monthlyOPEX / grossRevenue) * 100).toFixed(2) : 0}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage

