import './Home.css'
import heroImg from '../assets/hero-section.jpg'
import React from 'react'

export default function Home() {
  return (
    <>
    <div className='homeherosection'>


      <div className='hmhrcontainer1'>
       <p className='textbtn'>WEB  DEVELOPER</p>

       <h1 className='hmhrtitle'>Your Business Deserves <br/>A Website That Works</h1>

       <p className='hmhrpargraph'>
        I’m Muhammad Tahir Sarfraz — Web Developer from Lahore.<br/><br/>

        I build clean, fast, and professional websites for businesses, portfolios, and online stores.
        Using WordPress, Elementor, HTML, CSS, basic JavaScript, and React I create modern, mobile-friendly,
        and SEO-ready websites that not only look premium but also help your business grow,
        build trust, and convert visitors into customers.<br/><br/>

        From business websites to portfolios and complete e-commerce stores, 
        my focus is simple — beautiful design, smooth performance, and a website 
        that truly works for you.
       </p>
       <a href="https://wa.me/923260776745" target="_blank"rel="noopener noreferrer" className="hire-btn">Hire Me</a>

       <div className='service'>
        <div className='srvcbox'><h1 className='srvcboxtlt' >5+</h1><p className='srvcboxdes'>Practice Projects</p></div>   
        <div className='srvcbox'><h1 className='srvcboxtlt' >100%</h1><p className='srvcboxdes'>Commitment</p></div>
        <div><h1 className='srvcboxtlt' >24 Hours</h1><p className='srvcboxdes'>Reply Within</p></div>        
       </div>

      </div>


      <div className='hmhrcontainer2'>
        <img src={heroImg} className='heroimg'/>
        <p style={{textAlign:'center',fontSize:'14px', marginTop:'15px'}}>MUHAMMAD TAHIR SARFRAZ</p>
      </div>

    </div>

{/* 
  ---------------------------------------------------------------------------------------------------------------------------------
  ---------------------------------------------------section 2 of home page -------------------------------------------------------
  --------------------------------------------------------------------------------------------------------------------------------- */}
  
  <div className='secttion2'>
    <div className='section2box'>
      <img src="" className='section2boximg'/>
      <h3 ></h3>
    </div>

  </div>
   
   
   
   </>
  )
}
