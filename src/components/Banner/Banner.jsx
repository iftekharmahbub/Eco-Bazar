import React from 'react'
import BannerCard from './BannerCard'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// import required modules
import { Navigation, Pagination } from 'swiper/modules';
import { GoArrowLeft, GoArrowRight } from 'react-icons/go';

const Banner = () => {
  return (
      <>
          <Swiper
              navigation={{
                  enabled: true,
                  nextEl: '.nextArrow',
                  prevEl: '.prevArrow',
              }}
              modules={[Navigation, Pagination]}
              className="mySwiper bg-gren-gray-scale-100/70"
              slidesPerView={1}
              loop={true}
              pagination={{
                  clickable: true,
              }}
          >
              <div className="prevArrow hidden lg:inline-flex">
                  <GoArrowLeft />
              </div>
              <div className="nextArrow hidden lg:inline-flex">
                  <GoArrowRight />
              </div>
              <SwiperSlide>
                    <BannerCard/>  
              </SwiperSlide>
              <SwiperSlide>
                    <BannerCard/>  
              </SwiperSlide>
              <SwiperSlide>
                    <BannerCard/>  
              </SwiperSlide>
              
            
          </Swiper>
              
    </>
  )
}

export default Banner
