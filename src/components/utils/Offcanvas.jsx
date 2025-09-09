import React from 'react'
import { MdOutlineClose } from 'react-icons/md'

const Offcanvas = ({ header, children, showCart, showMenu, className, handleClose, closeCartHandler }) => {

  return (
    <>
      <div className={`offcanvas fixed inset-0 ${className} w-full h-screen bg-black/60 z-10 transition-all duration-200
            ${(showMenu || showCart) ? 'opacity-100 visible' : 'opacity-0 invisible'}`}
      >
        <div className={`offcanvas-content flex flex-col visible transition-all duration-400
          ${!showMenu && !showCart ? 'translate-x-[-100%]' : 'translate-x-[0]'}
          ${className}
          
          relative bg-white w-full max-w-[350px] h-full p-5`}>
            {/* ${!showCart ? 'translate-x-[100%]' : 'translate-x-[0]'} */}

          <div className="offcanvasHeader">
            <h3 className="text-3xl font-medium mb-4 ms-4 ">
              {header}
            </h3>
          </div>

          {/* Offcanvas close button */}
          <button
            onClick={handleClose || closeCartHandler}
            className='absolute top-6 right-6 text-3xl cursor-pointer'>
            <MdOutlineClose />
          </button>

          <div className="offcanvasDetails">
            {children}
          </div>
        </div>
      </div>
    </>
  )
}

export default Offcanvas
