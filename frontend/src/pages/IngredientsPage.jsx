import IngredientsTable from '../components/ingredients/IngredientsTable.jsx'
import SampleDataButton from '../components/common/SampleDataButton.jsx'

const IngredientsPage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4 flex justify-end">
        <SampleDataButton />
      </div>
      <IngredientsTable />
    </div>
  )
}

export default IngredientsPage

