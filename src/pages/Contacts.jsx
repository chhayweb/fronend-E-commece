import React from 'react'

function Contacts() {
  return (
    <div className='contact-page'>
      <h1 className='CTU'>Contact Us</h1>
      <div className="contact-form">
        <form action="" className='form'>
        <label htmlFor="">Name:</label>
        <br />
        <input type="text" placeholder='Enter your name' />
        <br />
        <label htmlFor="">Phone:</label>
        <br />
        <input type="tel" placeholder='Enter your phone number' />
        <br />
        <label htmlFor="">Message:</label>
        <br />
        <textarea name="" id="" cols="20" rows="10" placeholder='Type your message here...'></textarea>
        <br />
        <button className='smt'>Submit</button>

        </form>
      </div>
    </div>

  )
}

export default Contacts