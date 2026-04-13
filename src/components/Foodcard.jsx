// function FoodCard({ product }) {
//   const { product_name, brands, nutriments, image_small_url } = product

//   return (
//     <div className="food-card">
      
//       {/* Image */}
//       {image_small_url ? (
//         <img src={image_small_url} alt={product_name} />
//       ) : (
//         <p>No Image Available</p>
//       )}

//       {/* Name */}
//       <h2>{product_name ? product_name : "Unknown Product"}</h2>

//       {/* Brand */}
//       <p><strong>Brand:</strong> {brands || "Unknown"}</p>

//       {/* Nutrients */}
//       <p>Calories: {nutriments?.['energy-kcal_100g'] || "N/A"} kcal</p>
//       <p>Protein: {nutriments?.proteins_100g || "N/A"} g</p>
//       <p>Carbs: {nutriments?.carbohydrates_100g || "N/A"} g</p>
//       <p>Fat: {nutriments?.fat_100g || "N/A"} g</p>

//     </div>
//   )
// }

// export default FoodCard

import { useNavigate } from 'react-router-dom'

function FoodCard({ product }) {
  const navigate = useNavigate()

  return (
    <div onClick={() => navigate(`/product/${product.code}`)}>
      <h3>{product.product_name}</h3>
    </div>
  )
}

export default FoodCard