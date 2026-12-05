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
       <a to="/" className="menu">Home</a>
       <a to="/about" className="menu">About</a>
       <a to="/contact" className="menu">Contact</a>
       <a to="/portfolio" className="menu">Portfolio</a>
       <a to="/blogs" className="menu">Blogs</a>
      </div>
      <a href="https://wa.me/923260776745" class="whtsp"> Hire me  </a>
       
        
   
    </navbar>

  )

}
 




export default Navbar
