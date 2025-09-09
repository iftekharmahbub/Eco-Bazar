import React from 'react'
import FrontEndLayout from './layouts/FrontEndLayout.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import ShopPage from './pages/ShopPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import BlogPage from './pages/BlogPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<FrontEndLayout />} >
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path='/contact' element={<ContactPage/>} />
          <Route path='/about' element={<AboutPage/>} />
          <Route path='/blog' element={<BlogPage/>} />
        </Route>
      </Routes>
    </BrowserRouter> 
     
  
  )
}

export default App
