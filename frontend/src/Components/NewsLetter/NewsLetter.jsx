import React from 'react'
import './NewsLetter.css'


const NewsLetter = () => {
  return (
    <div className='newsletter'>
        <h1>Get Exclusive Offers On Your Gmail</h1>
        <p>subscribe to our newletter and stay updated</p>
    <div>
        <input type="Email" placeholder='Your Email Id' />
        <button>subscribe</button>
    </div>
      </div>
  )
}

export default NewsLetter
