import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()

  const {
    product_name,
    image_small_url,
    brands
  } = product

  return (
    <div 
      className="food-card"
      onClick={() => navigate(`/product/${product.code}`)}
    >
      {/* IMAGE */}
      {image_small_url ? (
        <img src={image_small_url} alt={product_name} />
      ) : (
        <div className="no-image">🍓</div>
      )}

      {/* NAME */}
      <h3>{product_name}</h3>

      {/* BRAND */}
      <p>{brands}</p>
    </div>
  )
}

export default FoodCard