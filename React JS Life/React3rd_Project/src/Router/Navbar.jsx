import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { IoHomeOutline } from "react-icons/io5";
import './Style.css';


function Navbar() {
  return (


    // <div style={{backgroundColor:"red", height:"50px" , display:'flex', gap:'20px'}}>
    <div className='bg-red-900 h-15 flex gap-5 justify-end pr-20 items-center text-2xl text-white'>
  <div className='flex'>
      <NavLink to="Home">Home   </NavLink>
   <IoHomeOutline />
  </div>

      <NavLink to="Items">Items</NavLink>
      <NavLink to="About">About</NavLink>
      <NavLink to="Contact">Contact</NavLink>
    </div>
    
  )
}

export default Navbar
