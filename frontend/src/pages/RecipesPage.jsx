import { useApp } from '../context/AppContext.jsx'
import RecipeTable from '../components/recipes/RecipeTable.jsx'
import SampleDataButton from '../components/common/SampleDataButton.jsx'

const RecipesPage = () => {
  const { loading } = useApp()

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading recipes...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Recipes</h1>
        <SampleDataButton />
      </div>

      {/* Recipe Table */}
      <RecipeTable />
    </div>
  )
}

export default RecipesPage

