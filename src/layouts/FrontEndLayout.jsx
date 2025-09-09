import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../pages/footer.jsx'
import Topheader from '../components/Header/TopHeader.jsx'
import Navbar from '../components/Header/Navbar.jsx'


const FrontEndLayout = () => {
  return (
    <>
      <header>
        <Topheader />
        <Navbar />
      </header>
      <main>
        <Outlet />
      </main>
      <Footer/>
    </>
  )
}

export default FrontEndLayout
