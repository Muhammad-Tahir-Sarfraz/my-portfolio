import './Navbar.css'
import navLogo from '../assets/logo.jpg'
import React, {useState} from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from '../Pages/Home'
import About from '../Pages/About'
import Contact from '../Pages/Contact'
import Portfolio from '../Pages/Portfolio'
import Blogs from '../Pages/Blogs'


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
    <BrowserRouter>
    <navbar className="navbar">
      <button onClick={controlMenu} class="menu-btn">
        <i className={menuopen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'}></i>
       </button>
      <img src={navLogo} class="logoImg" />
      <div className={menuopen ? 'nav-links open' : 'nav-links'}>
       <Link to="/" className="menu">Home</Link>
       <Link to="/about" className="menu">About</Link>
       <Link to="/contact" className="menu">Contact</Link>
       <Link to="/portfolio" className="menu">Portfolio</Link>
       <Link to="/blogs" className="menu">Blogs</Link>
      </div>
      <a href="https://wa.me/923260776745" class="whtsp"> Hire me  </a>
       
        
   
    </navbar>

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/portfolio' element={<Portfolio/>}/>
      <Route path='/blogs' element={<Blogs/>}/>
    </Routes>
</BrowserRouter>
  )

}
 




export default Navbar
