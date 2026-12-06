import React from 'react'
import './Blogs.css'
import bloghrimg from '../assets/blogs.jpg'
function Blogs() {
  return (
    <div className='blgherosection'>
      <div className='blgtheorybox'>
        <p className='blgtxtbtn'>Blogs</p>
        <h1 className='blgtlt'>Latest Blog & Tips</h1>
        <p className='blgdes'>Stay updated with web development tips, tricks, and real insights. ;
           I write about WordPress, React, website design, and practical solutions that;
           I use in my own projects, so you can learn step by step and improve your skills easily.</p>
      </div>

      <div className='blgimgbox'>
        <img src={bloghrimg} className='blgimg'/>
      </div>
    </div>
  )
}

export default Blogs
