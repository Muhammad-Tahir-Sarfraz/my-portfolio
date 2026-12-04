import './Navbar.css'
import navLogo from '../assets/logo.jpg'
import React, {useState} from 'react'

const Navbar = () => {
  const[menuopen, setMenuopen] = useState(false)

  function controlMenu() {
    if (menuopen === true) {
      setMenuopen(false)
    } else {
      setMenuopen(true)
    }
  }

  return (
    <navbar className="navbar">
      <button onClick={controlMenu} class="menu-btn">
        <i className={menuopen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
       </button>
      <img src={navLogo} class="logoImg" />
      <div className={menuopen ? 'nav-links open' : 'nav-links'}>
       <a href="" className="menu">Home</a>
       <a href="" className="menu">About</a>
       <a href="" className="menu">Contact</a>
       <a href="" className="menu">Portfolio</a>
       <a href="" className="menu">Blogs</a>
      </div>
      <button className='hire'>
        <a href="https://wa.me/923260776745" class="whtsp"> Hire me  </a>
      </button>
       
        
   
    </navbar>

  )

}
 




export default Navbar
