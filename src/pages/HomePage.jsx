import React from 'react'
import Banner from '../components/Banner/Banner'
import CustomerService from '../components/Customar Service/CustomerService'
import FeatureProduct from '../components/Feature Product/FeatureProduct'

const HomePage = () => {
  return (
    <>
      <Banner />
      <CustomerService />
      <FeatureProduct limit={8} />
    </>
  )
}

export default HomePage
