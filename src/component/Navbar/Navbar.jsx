import React from 'react'
import './Navbar.css'
import logo from '../../assets/netflix.png'
import search_icon from '../../assets/search_icon.png'
import bell_icon from '../../assets/Bell_icon.png'
import profile from '../../assets/profile.png'
import caret from '../../assets/caret.png'

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <img src={logo} alt="" />
        <ul>
          <li>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>
      <div className="navbar-right">
        <img src={search_icon} alt="Search" className="icon" />
        <p>Children</p>
        <img src={bell_icon} alt="Notifications" className="icon" />
        <div className="navbar-profile">
          <img src={profile} alt="Profile" className="profile" />
          <img src={caret} alt="Dropdown arrow" className="caret" />
          <div className="dropdown">
            <p>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar;