import React from 'react'
import { Link } from 'react-router'

function Nav() {
    return (
        <nav className="w-full bg-white shadow-md px-6 py-4 flex justify-between items-center">

            {/* Logo */}
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer">
                MyLogo
            </h1>

            {/* Menu */}
            <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
                <li className="hover:text-blue-600 cursor-pointer">Home</li>
                <li className="hover:text-blue-600 cursor-pointer">Shop</li>
                <li className="hover:text-blue-600 cursor-pointer">About</li>
                <li className="hover:text-blue-600 cursor-pointer">Contact</li>
            </ul>

            {/* Right side */}
            <div className="flex items-center gap-4">
                <button className="px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition">
                    <Link to={"/login"}>Login</Link>
                </button>
            </div>

        </nav>
    )
}

export default Nav