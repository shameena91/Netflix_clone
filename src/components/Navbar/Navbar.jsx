import React, { useEffect, useRef } from 'react'
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_image from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logOut } from '../../firebase'
import { Link } from 'react-router-dom'


function Navbar() {
  const navref=useRef()
  useEffect(()=>{
window.addEventListener('scroll',()=>{

    if(window.scrollY>=80)
  {
    navref.current.classList.add('nav-dark')
  }else {
    navref.current.classList.remove('nav-dark')
  }
})



  },[])
  return (
    <div ref={navref} className='navbar'>
        <div className="navbar-left">
<img src={logo} alt=""  />
<ul>
    <li>
      <Link to="/">Home 
      </Link>
   
      </li>
    <li>TV Shows</li>
    <li>New & Popular</li>
   <li>
      <Link to="/watchlist">My List</Link>
    </li>
   

    <li>Browse by Languages</li>
</ul>

        </div>
        <div className="navbar-right">
            <img src={search_icon} className='icons' alt="" />
            <p>Children</p>
            <img src={bell_icon} className='icons' alt="" />
            <div className="navbar-profile">
              <img src={profile_image} className='profile' alt="" />
              <img src={caret_icon} alt="" />
              <div className='dropdown'>
                <p onClick={()=>{logOut()}}>Sign Out of Netflix</p>
              </div>
            </div>
        </div>
        
      
    </div>
  )
}

export default Navbar
