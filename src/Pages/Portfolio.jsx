import React from 'react'
import './Portfolio.css';
import Portimg from '../assets/portfolio.jpg'

function Portfolio() {
  return (
    <div className='porthero'>


      <div className='porttheory'>
        <p className='porttextbtn'>My Project</p>
        <h1 className='porttlt'>Projects I Built While Learning</h1>
        <p className='portdes'>These are practice projects I built to learn WordPress, HTML, CSS, JavaScript & React. 
          I am now looking for my first freelance project.</p>
          <div className='portbtnbox' >
            <button className='vwprojectbtn'>View Project &nbsp; <i className="fa-solid fa-arrow-down"></i></button>
            <button className='contactbtn'>Contact me &nbsp; <i className="fa-solid fa-arrow-right"></i></button>
          </div>
          <div className='projectdtl'>
              <p className='dtltlt'><span className='dtlcount'>06&nbsp;</span>Practice project</p>
              <p className='dtltlt'><span className='dtlcount'>04&nbsp;</span> project types</p>
              <p className='dtltlt'><span className='dtlcount'><i className="fa-solid fa-clock"></i>&nbsp;</span> Built step by step</p>
          </div>
      </div>


      <div className='portfolioimgbox'>
        <img src={Portimg} className='portimghero' />
      </div>
    </div>
  )
}

export default Portfolio
