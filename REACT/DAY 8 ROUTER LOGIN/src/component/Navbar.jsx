import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className='border border-black w-full h-[10vh] flex justify-between items-center px-5'>
        <h1 className='text-[40px]'>Logo</h1>
        <ul className='flex items-center gap-10'>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/about"}>About</Link></li>
            <li><Link to={"/dashboard"}>Dashboard</Link></li>
            <li><button className='border border-black px-2 py-1 rounded-md'><Link to={"/login"}>Login</Link></button></li>
        </ul>
    </header>
  )
}

export default Navbar
