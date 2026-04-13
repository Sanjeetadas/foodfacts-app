import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
        )

        if (!cancelled) {
          setProduct(res.data.product)
          setLoading(false)
        }
      } catch {
        setLoading(false)
      }
    }

    fetchProduct()

    return () => {
      cancelled = true
    }
  }, [barcode])

  if (loading) return <p>Loading...</p>
  if (!product) return <p>No product found</p>

  const isSaved = saved.some(p => p.code === barcode)

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>

      <p>Brand: {product.brands}</p>

      <p>Calories: {product.nutriments?.['energy-kcal_100g']}</p>

      <button onClick={() => {
        if (isSaved) {
          dispatch({ type: 'REMOVE', code: barcode })
        } else {
          dispatch({ type: 'ADD', product })
        }
      }}>
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  )
}

export default DetailPage