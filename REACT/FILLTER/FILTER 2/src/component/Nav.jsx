import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Nav({search, setsearch}) {

    

    return (
        <header className='border border-black w-full h-[70px] flex justify-around items-center '>
            <div>Logo</div>
            <ul className='flex justify-center items-center gap-5'>
                <li><Link to={"/"}>Home</Link></li>
                <li><Link to={"/about"}>about</Link></li>
                <li><Link to={"/contact"}>Contact</Link></li>
                <li><Link to={"/footer"}>footer</Link></li>
            </ul>
            <input type="text" placeholder='Search...' className='border border-black outline-none pl-2 py-1' value={search} onChange={(e) => setsearch(e.target.value)} />
        </header>
    )
}

export default Nav
