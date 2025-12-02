import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>

<div className="footer-content">
    <div className="footer-content-left">
      <h1>FOOD ON</h1>
        <p>Enjoy Delicious Foods at Your Doorsteps in an affordable price. No Transportation worries! No Hurries ! Just Enjoy your Food.</p>
   <div className="footer-social-icons">
    <img src={assets.facebook_icon} alt="" />
    <img src={assets.twitter_icon} alt="" />
    <img src={assets.linkedin_icon} alt="" />
   </div>
    </div>
    <div className="footer-content-center">
        <h2>Company</h2>
        <ul><li>Home</li>
        <li>About us</li>
        <li>Delivery</li>
        <li>Privacy</li> </ul>
    </div>
    <div className="footer-content-right">
        <h2>Get In Touch</h2>
        <ul>
            <li>12345678</li>
            <li>contact@ .com</li>
        </ul>
        </div>
</div><hr />
<p className='footer-copyright'>
    Copyright 2025. All rights Reserved....
</p>

    </div>
  )
}

export default Footer