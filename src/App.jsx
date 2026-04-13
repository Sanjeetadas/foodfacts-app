import { useState } from 'react'
import SearchBar from './components/SearchBar'
import FoodList from './components/Foodlist'

function App() {

  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (query) => {
    setLoading(true)

    try {
      const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`

      const response = await fetch(url)
      const data = await response.json()

      // ✅ Filter valid products
      const filteredProducts = data.products.filter(
        (p) => p.product_name && p.product_name.trim() !== ''
      )

      setResults(filteredProducts)

    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <h1>🥗 FoodFacts</h1>

      <SearchBar onSearch={handleSearch} />

      {/* Loading */}
      {loading && <p>Loading...</p>}

      {/* Empty state */}
      {!loading && results.length === 0 && (
        <p>Search for a food above to see its nutrition info.</p>
      )}

      {/* Results */}
      <FoodList products={results} />

    </div>
  )
}

export default App