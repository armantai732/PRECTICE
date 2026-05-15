import React, { useState } from 'react'
import { Link } from 'react-router'

function Signup() {


    const [form, setform] = useState({
        name: "",
        email: "",
        password: "",
        conpassword: ""
    })


    const handlechange = (e) => {
        setform(
            {
                ...form,
                [e.target.name]: e.target.value
            }
        )
    }



    const handleSubmit = (e) => {
        e.preventDefault();

        let users = JSON.parse(localStorage.getItem("users")) || []
        let check = users.find((u) => u.email === form.email)

        if (check) {
            alert("alrea")
        } else {
            users.push(form)
            localStorage.setItem("users", JSON.stringify(users))
            alert("user register successfully")


            setform({
                name: "",
                email: "",
                password: "",
                conpassword: ""
            })
        }


    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">

            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

                {/* Title */}
                <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                    Sign Up
                </h2>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                    {/* Name */}
                    <input
                        type="text"
                        value={form.name}
                        name='name'
                        onChange={handlechange}
                        placeholder="Enter your name"
                        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Email */}
                    <input
                        type="email"
                        name='email'
                        value={form.email}
                        onChange={handlechange}
                        placeholder="Enter your email"
                        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Password */}
                    <input
                        type="password"
                        name='password'
                        value={form.password}
                        onChange={handlechange}
                        placeholder="Enter your password"
                        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Confirm Password */}
                    <input
                        type="password"
                        name='conpassword'
                        value={form.conpassword}
                        onChange={handlechange}
                        placeholder="Confirm your password"
                        className="border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Button */}
                    <button type='submit' className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                        Sign up
                    </button>

                </form>

                {/* Extra */}
                <p className="text-center text-gray-600 mt-4">
                    Already have an account?
                    <span className="text-blue-600 cursor-pointer ml-1">
                        <Link to={"/login"}>Login</Link>
                    </span>
                </p>

            </div>

        </div>
    )
}

export default Signup