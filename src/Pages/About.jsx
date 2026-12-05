import React from 'react'
import './About.css'
import sec1system from '../assets/system.jpg'
function About() {
  return (
    <div className='about-hero-sec'>
        <div className='theory'>
          <a href="#" className='textbtn'>About me</a>
          <h1 className='abouttitle'>I'm Muhammad Tahir Sarfraz — Web Developer From Lahore</h1>
          <p className='aboutdes'>I am a web developer with an Associate Degree, learning by building
             and growing one honest project at a time. I enjoy turning clear ideas into clean, fast,
             and easy-to-use websites — and I am ready for my first freelance project.</p>
             <div style={{display:'flex', gap:'20px'}}>
             <button className='skillbtn'>My skill &nbsp; <i class="fa-solid fa-arrow-right"></i></button>
             <button className='buildbtn'>What I Build</button>   
             </div>
             <div className='seviceinfobox'>
               <p className='locAva'><i class="fa-solid fa-location-dot"></i> &nbsp;Lahore, Pakistan</p>
               <p className='locAva'><i class="fa-solid fa-circle-check"></i> &nbsp;Available for freelance work</p>
             </div>            
        </div>

        <div className='aboutsec1img'>
          <img src={sec1system} className='systemimg'/>
        </div>
      
    </div>
  )
}

export default About
