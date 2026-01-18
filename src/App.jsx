import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contacts'
import RootLayout from './Layouts/RootLayout'
import ProductDeteil from './pages/ProductDeteil'
import './App.css'




function App() {
  return (
    <div>  
    <BrowserRouter>
      <Routes>

        <Route path="/" element={ <RootLayout/> }>
          <Route path="/" element={ <Home/> }></Route>
          <Route path="/product" element={ <Product/> }></Route>
          <Route path="/about" element={ <About/> }></Route>
          <Route path="/contact" element={ <Contact/> }></Route>
          <Route path='product/:id' element={ <ProductDeteil/> }></Route>
        </Route>
      
      
      </Routes>
      
      
      </BrowserRouter>
    </div>
  )
}


export default App