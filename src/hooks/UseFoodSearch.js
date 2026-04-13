import { useState } from 'react'
import axios from 'axios'

function useFoodSearch() {
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const searchFood = async (query) => {
    setLoading(true)
    setError(null)

    // 🔁 retry logic
    const fetchWithRetry = async (retries = 3) => {
      try {
        const response = await axios.get(
          "/api/cgi/search.pl",
          {
            params: {
              search_terms: query,
              json: 1,
              page_size: 10
            }
          }
        )

        return response

      } catch (err) {
        if (retries > 0) {
          console.log("Retrying...", retries)
          return fetchWithRetry(retries - 1)
        } else {
          throw err
        }
      }
    }

    try {
      const response = await fetchWithRetry()

      const products = response.data.products || []

      const filtered = products.filter(
        (p) => p.product_name && p.product_name.trim() !== ''
      )

      setResults(filtered)

    } catch (err) {
      console.error(err)
      setError("Server busy. Please try again 💖")
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  return { results, loading, error, searchFood }
}

export default useFoodSearch