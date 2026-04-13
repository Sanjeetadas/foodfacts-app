// import { useState } from 'react'
// import SearchBar from './components/SearchBar'
// import FoodList from './components/Foodlist'

// function App() {

//   const [results, setResults] = useState([])
//   const [loading, setLoading] = useState(false)

//   const handleSearch = async (query) => {
//     setLoading(true)

//     try {
//       const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&json=1&page_size=10`

//       const response = await fetch(url)
//       const data = await response.json()

//       // ✅ Filter valid products
//       const filteredProducts = data.products.filter(
//         (p) => p.product_name && p.product_name.trim() !== ''
//       )

//       setResults(filteredProducts)

//     } catch (error) {
//       console.error("Error fetching data:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div>
//       <h1>🥗 FoodFacts</h1>

//       <SearchBar onSearch={handleSearch} />

//       {/* Loading */}
//       {loading && <p>Loading...</p>}

//       {/* Empty state */}
//       {!loading && results.length === 0 && (
//         <p>Search for a food above to see its nutrition info.</p>
//       )}

//       {/* Results */}
//       <FoodList products={results} />

//     </div>
//   )
// }

// export default App


import { useReducer } from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import HomePage from './pages/Homepage'
import DetailPage from './pages/DetailPage'
import SavedPage from './pages/SavedPage'

function savedReducer(state, action) {
  switch (action.type) {
    case 'ADD':
      if (state.find(item => item.code === action.product.code)) {
        return state
      }
      return [...state, action.product]

    case 'REMOVE':
      return state.filter(item => item.code !== action.code)

    default:
      return state
  }
}

function App() {
  const [saved, dispatch] = useReducer(savedReducer, [])

  return (
    <div>
      <NavBar savedCount={saved.length} />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:barcode" element={
          <DetailPage saved={saved} dispatch={dispatch} />
        } />
        <Route path="/saved" element={
          <SavedPage saved={saved} dispatch={dispatch} />
        } />
      </Routes>
    </div>
  )
}

export default App