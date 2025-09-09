import React from 'react'
import { LuArrowRight } from 'react-icons/lu';
import { Link } from 'react-router-dom';

const BannerCard = () => {
  return (
    <>
          <div className='bannerBg h-full lg:h-[640px] py-10 grid relative' >
              <div className="container grid grid-cols-1 lg:grid-cols-2 justify-center items-center gap-[43px]">
                  
                  <div className="bannerImg order-2 lg:order-1">
                      <img src="/public/images/banner_img.png"
                          className='max-w-[80%] lg:max-w-full block mx-auto'
                          alt="" />
                  </div>

                  <div className="bannerCnt order-1 lg:order-2 w-full max-w-[100%] ">
                      <p
                          className=' font-medium text-sm leading-[100%] uppercase text-branding-success'>
                          Welcome to shopery
                      </p>

                      <h2
                          className='font-semibold text-5xl lg:text-7xl leading-[120%] text-gray-scale-gray--900 pt-2 pb-3 lg:pb-7'>
                          Fresh & Healthy
                          Organic Food
                      </h2>

                      <h3
                          className='font-normal text-3xl lg:text-4xl leading-[120%] text-gray-scale-gray--900'>Sale up to 
                          <span className='ms-3 font-semibold text-branding-warning'>
                              30% OFF
                          </span>
                      </h3 >
                      <p
                          className='font-normal text-sm leading-[150%] text-gray-scale-gray--500 pt-3 pb-8' >
                          Free shipping on all your order. we deliver, you enjoy
                      </p>
                      <Link to="/shop" className='flex items-center gap-1 commonBtn'>
                          Shop Now 
                          <LuArrowRight />
                      </Link>
                  </div>
              </div>
      </div>
    </>
  )
}

export default BannerCard
