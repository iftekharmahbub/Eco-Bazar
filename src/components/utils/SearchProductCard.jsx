// import React from 'react'
// import { Link } from 'react-router-dom'

// const SearchProductCard = ({ product }) => {
//     return (
//         <div className='productCard'>
//             <Link to="" className='grid lg:grid-cols-2 place-items-center '>
//                 <div className="productImage">
//                     <img
//                         className='w-full h-[200px] object-cover'
//                         src={product.images} alt="" />
//                 </div>
//                 <div className="productDetails">
//                     <h3 className="productName">{product.title}</h3>
//                     <p className='text-sm'>${product.price}</p>
//                 </div>
//             </Link>
//         </div>
//     )
// }

// export default SearchProductCard

import React from "react";
import { Link } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const SearchProductCard = ({ product }) => {
    return (
        <div className="productCards">
            <Link
                to={`/product/${product.id}`}
                className=" border-b border-gray-400/50 lg:border-none pb-5 lg:pb-0 lg:shadow-none lg:hover:scale-105 transition-all duration-500 grid grid-cols-2 place-items-start items-center  p-2">
               
                <div className="productImage lg:col-span-1">
                    <img className="lg:w-full w-[200px] " src={product?.images[0]} alt="" />
                </div>

                <div className="productDetails col-auto ps-3">
                    <h4 className="text-lg font-normal">{product.title}</h4>
                    <p className="text-sm font-normal">${product.price}</p>
                    <p className="text-sm flex items-center gap-2">
                        <span className="text-amber-400">
                            <FaStar />
                        </span>
                        {product.rating}
                    </p>
                </div>
            </Link>
        </div>
    );
};

export default SearchProductCard;
