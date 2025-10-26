import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'

function Layout() {
  return (
  <section>
     <Navbar/>

<Outlet/>



     <h1 style={{backgroundColor:"black",height:"40px" }}>Footer</h1>
  </section>
  )
}

export default Layout
