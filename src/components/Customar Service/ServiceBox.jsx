import React from 'react'

const ServiceBox = ({ service }) => {
  return (
      <div className='serviceBox flex flex-col text-center items-center py-6 lg:py-[40px] lg:hover:border-b-3 lg:hover:border-branding-success hover:cursor-pointer'>
          
          <div className="serviceImg h-[72px] w-[72px] flex items-center justify-center text-3xl text-center text-branding-success mb-4">
              <span>
                  {service.icon}
              </span>
          </div>
          
          <div className="Content">
              <h4
                  className='font-semibold mb-2 text-lg leading-[150%] text-gray-scale-gray--900'>
                  {service.title}
              </h4>
              <p
                  className='font-normal text-sm leading-[150%] text-gray-scale-gray--400'>
                  {service.description}
              </p>
        </div>
    </div>
  )
}

export default ServiceBox
