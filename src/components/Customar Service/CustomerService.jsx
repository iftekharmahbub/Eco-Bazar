import React from 'react'
import ServiceBox from './ServiceBox'
import { LiaHeadsetSolid, LiaLockSolid, LiaMoneyBillSolid, LiaShippingFastSolid } from 'react-icons/lia';

const CustomerService = () => {

  const services = [
    {
      title: "Free Shipping",
      description: "Free shipping with discount",
      icon: <LiaShippingFastSolid />
    },
    {
      title: "Great Support 24/7",
      description: "Instant access to Contact",
      icon: <LiaHeadsetSolid />
    },
    {
      title: "Money Back Guarantee",
      description: "100% money back guarantee",
      icon: <LiaMoneyBillSolid />
    },
    {
      title: "Secure Payment",
      description: "Your payment is secure with us",
      icon: <LiaLockSolid />
    }
  ];

  return (
    <>
      <div className="container py-6 lg:py-0 grid grid-cols-1 lg:grid-cols-4 gap-6 mt-4 border-b border-gray-300 mb-15">
        {services.map((service, index) => (
          <ServiceBox key={index} service={service} />
        ))}
      </div>
    </>
  )
}

export default CustomerService

