import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [ham, setham] = useState(false)

  const hamToggle =()=>{
    return setham(!ham)
  }

  return (
    <header>
      <div className="container navct">
        <div className="grid navbar-grid">
        <div className="Logo">
          <NavLink to='/'><span class="logo-nation">Nation</span><span class="logo-vue">Vue</span></NavLink>
        </div>

        <nav className={ham ? "menu-mobile" :"menu-web"}>
          <ul>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/about'>About</NavLink></li>
            <li><NavLink to='/country'>Country</NavLink></li>
            <li><NavLink to='/contact'>Contact</NavLink></li>
            
          </ul>
        </nav>

        <div className="ham-menu">
          <button onClick={hamToggle}><GiHamburgerMenu /></button>
        </div>
      </div>
      </div>
    </header>
  )
}

export default Navbar
