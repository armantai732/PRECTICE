import React from 'react'
import { Link } from 'react-router'

function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Login
        </h2>

        {/* Form */}
        <form className="flex flex-col gap-4">
          
          {/* Email */}
          <input
            type="email"
            placeholder="Enter your email"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter your password"
            className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Button */}
          <button className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>

        </form>

        {/* Extra */}
        <p className="text-center text-gray-600 mt-4">
          Don’t have an account? 
          <span className="text-blue-600 cursor-pointer ml-1">
            <Link to={"/signup"}>Sign Up</Link>
          </span>
        </p>

      </div>

    </div>
  )
}

export default Login