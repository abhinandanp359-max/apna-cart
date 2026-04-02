import React from 'react'
import Product from './Product'

export default function ProductList({ 
  products, 
  incrementQuantity, 
  decrementQuantity, 
  removeItem 
}) {

  if (!products || products.length === 0) {
    return <h3>No Products</h3>
  }

  return (
    products.map((product, i) => (
      <Product 
        key={product.id}
        product={product} 
        index={i}
        incrementQuantity={incrementQuantity} 
        decrementQuantity={decrementQuantity}
        removeItem={removeItem}
      />
    ))
  )
}