import SearchBar from '../components/SearchBar'
import FoodList from '../components/Foodlist'
import useFoodSearch from '../hooks/UseFoodSearch'
import ErrorMessage from '../components/ErrorMessage'

function HomePage() {
  const { results, loading, error, searchFood } = useFoodSearch()

  return (
    <div className="page">
      <h2>Search Nutrition Info</h2>

      <SearchBar onSearch={searchFood} />

      {loading && <p>Loading...</p>}
      {error && <ErrorMessage message={error} />}

      {!loading && results.length === 0 && (
        <p>Search for a food above</p>
      )}

      <FoodList products={results} />
    </div>
  )
}

export default HomePage