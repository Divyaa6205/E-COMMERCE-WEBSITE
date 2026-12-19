import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">
          Description
        </div>
        <div className="descriptionbox-nav-box fade">
          Reviews
          </div>
      </div>
      <div className="descriptionbox-description">
        <p>An e-commerce website is an online platform that allows customers to browse, search, and purchase products or services over the internet. It provides a convenient shopping experience by enabling users to view product details, add items to a shopping cart, and complete secure online payments from anywhere.</p>
      </div>
      
    </div>
  )
}

export default DescriptionBox
