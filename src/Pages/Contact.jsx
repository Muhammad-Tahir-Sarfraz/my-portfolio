import React from 'react'
import './Contact.css'
import contactimg from '../assets/contact.jpg'
function Contact() {
  return (
    <div className='contacthero'>
      <h1 className='cnttlt'>Let's Work Together</h1>
      <p className='cntdes'>Have a project idea, need a website, or just want to discuss? I m available for freelance work and <br/>collaborations
         Send me a message and I ll get back to you within 24 hours.</p>
         <p className='cntlabel'>Looking for my first freelance project — let's start with yours.</p>
         <img src={contactimg} className='cntimg'/>
         <div className='cntbtn'>
          <a href="sms:+923260776745" className='cntmsg'>Send a Message &nbsp; <i class="fa-solid fa-arrow-right"></i></a>
          <a href="tel:+923260776745" className='cntcall'><i className="fa-solid fa-phone"></i> &nbsp; Call Now</a>
         </div>
    </div>
  )
}

export default Contact
