import React, { useEffect, useState } from 'react'
import ProductHeader from '../utils/ProductHeader'
import FeatureProductCard from './FeatureProductCard'

const FeatureProduct = ({limit}) => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  useEffect(() => {
    // Fetch featured products data here
    fetch(`https://dummyjson.com/products?limit=${limit}&skip=25`)
      .then(res => res.json())
      .then(data => {
        setFeaturedProducts(data.products);
      });
  }, []);

  return (
    <div className='container'>
        <ProductHeader heading={"Featured Products"} />
      <div className='productCards pb-40 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ' >
        {featuredProducts.map((product, index) => (
          <FeatureProductCard key={index} product={product} />
        ))}
        </div>
    </div>
  )
}

export default FeatureProduct
