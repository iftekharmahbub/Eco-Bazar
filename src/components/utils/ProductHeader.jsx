import React from 'react'
import { GoArrowRight } from 'react-icons/go'
import { Link } from 'react-router-dom'

const ProductHeader = ({ heading }) => {
  return (
    <>
          <div className="container flex justify-between items-center py-[40px] !px-3 ">
              
              <div className="header font-semibold lg:text-[40px] text-2xl leading-[120%] text-gray-scale-gray--900">
                  {heading}
              </div>

        <Link 
          to={`/products`}
          className='gap-2 text-center hover:cursor-pointer flex items-center font-medium text-sm lg:text-lg leading-[150%] text-branding-success'>
                  View All
                  <GoArrowRight className='lg:text-xl text-lg' />
              </Link>
      </div>
    </>
  )
}

export default ProductHeader
