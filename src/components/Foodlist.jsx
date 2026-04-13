import FoodCard from './Foodcard'

function FoodList({ products }) {

  if (products.length === 0) {
    return <p>No results found. Try a different search.</p>
  }

  return (
    <div className="food-list">
      {products.map((product) => (
        <FoodCard 
          key={product.code}   // ✅ UNIQUE KEY
          product={product} 
        />
      ))}
    </div>
  )
}

export default FoodList