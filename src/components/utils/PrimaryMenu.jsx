import React, { useState } from 'react'
import { NavLink } from 'react-router-dom';

const PrimaryMenu = ({ className }) => {
    const [Menus, ] = useState([
        { to: '/', label: 'Home' },
        { to: '/about', label: 'About' },
        { to: '/shop', label: 'Shop' },
        { to: '/blog', label: 'Blog' },
        { to: '/contact', label: 'Contact' },
    ]);
  return (
      <ul className={`flex gap-[27px] navbar-menu ${className}`} >
            {Menus.map((link, index) => (
                <li key={index} className={`text-[14px] font-medium leading-[150%] text-gren-gray-scale-600 `}>
                    <NavLink to={link.to} >
                        {link.label}
                    </NavLink>
                </li>
            ))}
        </ul>
  )
}

export default PrimaryMenu
