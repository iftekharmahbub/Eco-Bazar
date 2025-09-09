import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { FaAngleDown, FaRegUser } from "react-icons/fa6";
import PrimaryMenu from '../utils/PrimaryMenu';
import { PiPhoneCall } from "react-icons/pi";
import { GoHeart } from 'react-icons/go';
import { HiMenu, HiOutlineShoppingBag } from 'react-icons/hi';
import Search from '../utils/Search';
import Offcanvas from '../utils/Offcanvas';
import Cart from '../utils/Cart';


const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);

  const handleMenu = () => {
    setShowMenu(!showMenu);
  }

  const handleClose = () => {
    setShowMenu(false);
  }

  return (
    <nav className='border-b border-gray-400/50 lg:border-none px-4'>
      <div className="container grid grid-cols-5 py-4 items-center justify-center px-4 lg:px-0">

        {/* Primary Navigation Menu */}
        <div className="menus lg:col-span-2 items-center hidden lg:flex">
          <PrimaryMenu />
        </div>

        {/* Dropdown Menu for Mobile */}
        <div className="menuIcon lg:hidden col-span-1  items-center flex ">
          <button onClick={handleMenu} className='text-2xl cursor-pointer'>
            <HiMenu />
          </button>
        </div>

        {/* Dropdown Menu links for Mobile */}
        <Offcanvas
          handleClose={handleClose}
          showMenu={showMenu}
          header="Eco-Bazar"
          className="lg:hidden lg:invisible"
        >

          <div className="offcanvasMenu ps-4 pt-4">
            <PrimaryMenu className="flex flex-col gap-4" />
          </div>

        </Offcanvas>

        {/* Logo  */}
        <div className="logo text-center mx-auto col-span-3 lg:col-span-1">
          <Link to="/">
            <img src="../public/images/logo.png" alt="Logo" />
          </Link>
        </div>

        <div className="quicklinks col-span-1 lg:col-span-2 lg:flex justify-end place-items-center">

          {/* Phone Number */}
          <a
            href='tel:2195550114'
            className='lg:flex place-items-center hidden font-medium text-[14px] leading-[150%] text-gren-gray-scale-900 gap-2'>
            <span className='text-2xl '><PiPhoneCall /></span>
            <span>(219) 555-0114</span>
          </a>

          <ul className="flex gap-5 text-3xl place-items-center ml-10 items-center">

            {/* Search */}
            <li className='flex '>

              <Search />
            </li>

            {/* Wishlist */}
            <li className='hidden lg:block text-3xl'>
              <Link>
                <GoHeart />
              </Link>
            </li>

            {/* Cart */}
            <li className='relative text-2xl lg:text-3xl'>
              <Cart showMenu={showMenu} />
            </li>


            {/* User Profile */}
            <li className='hidden lg:block text-2xl'>
              <Link>
                <FaRegUser />
              </Link>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
