// import React, { useState } from 'react'
// import { Link } from 'react-router-dom';
// import { HiOutlineShoppingBag } from 'react-icons/hi';
// import Offcanvas from '../Offcanvas';

// const Cart = () => {

//     const [showCart, setShowCart] = useState(false);
//     const handleshowCart = () => {
//         setShowCart(!showCart);
//     }

//   return (
//     <>
//           <Link className='relative'
//               onClick={handleshowCart}
//           >
//               <HiOutlineShoppingBag />
//               <div
//                   className="cartCounter absolute rounded-full lg:w-[16px] lg:h-[16px] w-[12px] h-[12px] text-white text-[8px] lg:text-[10px] bg-branding-success-dark text-center leading-[12px] lg:leading-[16px]
//                 top-[2px] right-[-2px]">
//                   2
//               </div>
//           </Link>

//               {/* offcanvas cart menu */}

//           <Offcanvas header={"Cart"}
//               showCart={showCart}
//               >

//               </Offcanvas>
//     </>
//   )
// }

// export default Cart

import React, { useState } from 'react'
import Offcanvas from './Offcanvas'
import { Link } from 'react-router-dom'
import { HiOutlineShoppingBag } from 'react-icons/hi'


const Cart = () => {

    const [showCart, setShowCart] = useState(false);

    const showCartHandler = () => {
        setShowCart(!showCart);
    }

    const closeCartHandler = () => {
        setShowCart(false);
    }

    return (
        <div>
            <Link className='relative'
                onClick={showCartHandler}
            >
                <HiOutlineShoppingBag />
                <div
                    className="cartCounter absolute rounded-full lg:w-[16px] lg:h-[16px] w-[12px] h-[12px] text-white text-[8px] lg:text-[10px] bg-branding-success-dark text-center leading-[12px] lg:leading-[16px]
                    top-[2px] right-[-2px]">
                    2
                </div>
            </Link>

            <Offcanvas
                header={"Cart"}
                showCart={showCart}
                closeCartHandler={closeCartHandler}
            //   handleClose={handleshowCart}
            >
                <div className='offcanvasCart flex flex-col'>
                    <h3 className='text-xl font-semibold'>Your Cart</h3>
                    <div className='cartItems'>
                        {/* Map through cart items and display them here */}
                    </div>
                </div>

            </Offcanvas>
        </div>
    )
}

export default Cart
