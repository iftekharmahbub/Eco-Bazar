import React from 'react'

const Select = ({ options, className }) => {
  return (
    <div>
      <select className={` border border-gray-300 rounded-md p-1  ${className}`}>
        {/* <option value="">{placeholder}</option> */}
        {options.map(option => (
          <option key={option.id} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default Select
