import React from 'react'
import { Link } from 'react-router-dom'

function Nav({search, setsearch}) {
  return (
    <div className='border border-black w-full h-[70px] flex items-center justify-between px-5'>
      <h1 className='text-[30px]'>logo</h1>
      <input type="text" placeholder='Search..' value={search} onChange={(e)=>setsearch(e.target.value)} className='border py-1 px-3 border-black outline-none' />
      <ul className='flex items-center justify-center gap-8'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/About">About</Link></li>
        <li><Link to="/Like">Like</Link></li>
        <li><Link to="/Buynow">Buy now</Link></li>
      </ul>
    </div>
  )
}

export default Nav
