import React from 'react'
import footerpic from '../assets/logo.jpg'
import './Footer.css'

function Footer() {
  return (
    <>
    <div className='ftrmainbox'>  


         <div className='ftrbox1'>
          <img src={footerpic} className='ftrpic'/>
            <p className='ftrtext'>
              Building Modern & Fast Websites<br/>
               ● Available for Freelance Projects</p>
         </div>



         <div className='ftrbox2'>
          <a href="" className='ftrmenu'><i className="fa-solid fa-house"></i> &nbsp; Home</a>
          <a href="" className='ftrmenu'><i className="fa-solid fa-address-book"></i> &nbsp; About</a>
          <a href="" className='ftrmenu'><i className="fa-solid fa-phone"></i> &nbsp; Contact</a>
          <a href="" className='ftrmenu'><i className="fa-solid fa-briefcase"></i> &nbsp; Portfolio</a>
          <a href="" className='ftrmenu'><i className="fa-solid fa-rss"></i> &nbsp; Blogs</a>
         </div>



         <div className='ftrbox3'>
          <a href="https://wa.me/923260776745" className="social-icon"><i className="fa-brands fa-whatsapp"></i></a>
          <a href="https://www.linkedin.com/in/muhammad-tahir-sarfraz-ab116841b?utm_source=share_via&utm_content=profile&utm_medium=member_android" className="social-icon"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href="https://github.com/Muhammad-Tahir-Sarfraz" className="social-icon"><i className="fa-brands fa-github"></i></a>
          <a href="https://www.facebook.com/profile.php?id=61586463826228" className="social-icon"><i className="fa-brands fa-facebook-f"></i></a>
          <a href="https://www.youtube.com/@MuhammadTahir-q1z" className="social-icon"><i className="fa-brands fa-youtube"></i></a>
          <a href="https://www.instagram.com/muhammad561034?avpt=YWNiN2RtYjRhOXo=" className="social-icon"><i className="fa-brands fa-instagram"></i></a>
         </div>

    </div>
     
     <div className='btmbar'>
      <a href="tel:+923260776745" className='call'><i className="fa-solid fa-mobile-screen-button"></i> &nbsp; Let's Work Together - Call Now: 0326 0776745</a>
      <a href="https://my-portfolio-z9id.netlify.app/" className='call'>Copyright © 2026tahirsarfraz.site</a>
     </div>

  </>  
  )
}

export default Footer
