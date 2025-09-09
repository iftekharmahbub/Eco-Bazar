import React from 'react'
import { IoSearchOutline } from "react-icons/io5";

const SearchLabel = () => {
  return (
    
    <div className='flex text-2xl text-center'>
          <label className='cursor-pointer' >
          <IoSearchOutline className='searchIcon' />
          </label>
      </div>
   
  )
}

export default SearchLabel
