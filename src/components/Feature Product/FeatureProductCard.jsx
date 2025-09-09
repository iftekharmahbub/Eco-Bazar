import React from 'react'
import { HiOutlineShoppingBag } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import Ratings from '../utils/Ratings'
import { TiHeartOutline } from 'react-icons/ti'
import { PiEyeBold } from 'react-icons/pi'


const FeatureProductCard = ({ product }) => {
    return (
        <>
            <div
                className=' py-7 lg:py-0 border border-gren-gray-scale-100 rounded-lg productHover mainCard' >
                <Link
                    className="productImg bg-white relative"
                    to={`/product/${product.id}`}
                >
                    <img
                        loading='lazy'
                        src={product.thumbnail}
                        className='w-full mx-auto lg:max-w-[75%] max-w-[60%] object-cover hover:scale-105 transition-all duration-300'
                        alt="" />

                    <div className='hoverLinks flex flex-col gap-2 absolute right-5 top-5 translate-x-[150%] opacity-0 invisible '>
                        <span className='hoverIcon inline-block'>
                            <TiHeartOutline />
                        </span>
                        <span className='hoverIcon inline-block'>
                            <PiEyeBold />
                        </span>
                    </div>

                </Link>

                <div className="productInfo p-[16px] relative">
                    <Link
                        to={`/product/${product.id}`}
                        className=' hover:text-branding-success-dark transition-all duration-150 font-normal text-sm leading-[150%] text-gray-scale-gray--700'>
                        {product.title}
                    </Link>
                    <div className=' ProductPrice pb-2 gap-1 flex'>
                        <p className='font-medium text-base leading-[150%] text-gray-scale-gray--900' >
                            $
                            {(
                                product.price -
                                Math.round(product.price * (product.discountPercentage / 100))
                            ).toFixed(2)}

                        </p>
                        <del className="ml-1 font-normal text-gray-scale-gray-400">
                            ${product.price}
                        </del>

                    </div>
                    <Ratings count={product.rating} />

                    <div className='absolute top-10 right-4'>
                        <span className='shoppingBtn' >
                            <HiOutlineShoppingBag />
                        </span>
                    </div>
                </div>
            </div>
        
        </>
    )
}

export default FeatureProductCard
