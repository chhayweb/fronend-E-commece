import React from 'react'
import { Link, Outlet } from 'react-router'
import '../App.css'
import { useState } from 'react';
function RootLayout() {

  const [bar, setBar] = useState(false);

  const handleClick = () => {
    setBar(!bar);
  };

  return (
    <div>
      <div className='free-shipping'>🚚 Free shipping on orders over <span>50$</span> 🌟
      </div>
      <div className='header'>
        <div className='logo'>
          <i class="fa-solid fa-bars" onClick={handleClick}></i>
          <div>
            <h1>KH</h1>
          </div>
        </div>
        <div className='search-bar'>
          <nav>
            <Link to="/" className='a ac'>Home</Link> 
            <Link to="/product" className='a ac'>Product</Link> 
            <Link to="/contact" className='a ac'>Contact</Link> 
            <Link to="/about"className='a ac'>About</Link> 
          </nav>
        </div>
        <div className='cart-icon'>
          <span className='item'><i class="fa-regular fa-heart" ></i></span>
          <span className='item'><i class="fa-regular fa-user"></i></span>
          <span className='item'><i class="fa-solid fa-basket-shopping"></i></span>
        </div>
      </div>
      
      {bar && <div className='search-box'>
          <button onClick={handleClick} className='button-bars'>X</button>
          <nav  className={bar}>
            <Link to="/">+ Home</Link> 
            <Link to="/product">+ Product</Link> 
            <Link to="/contact">+ Contact</Link> 
            <Link to="/about">+ About</Link> 
         </nav>
         </div>}
      
      <Outlet />
      <div className='footer'>

      <div>
      <p className='foot'>© Copyright © 2026 - MasterIT Store</p><br />
      <p className='foot'>Designed by KH Team</p>
      </div>
      <div className='foot-nav'>
        <nav>
          <Link to="/" className='link-nav'>Home</Link> 
          <Link to="/contact" className='link-nav'>Contact Us</Link> 
          <Link to="/about" className='link-nav'>About</Link>
          <Link to="/term" className='link-nav'>Term and conditional</Link>
        </nav>
      </div>
    </div>  
    </div>
   
   
  )
}

export default RootLayout