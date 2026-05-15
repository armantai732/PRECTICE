import React from 'react'

function Login() {

    const handleSubmit = () => {
        localStorage.setItem("isLogin","true")
        alert("Login Successful")
    }

    return (
        <div className='border border-black w-full h-[90vh] flex items-center justify-center'>
            <button type='submit' className='border border-black px-2 py-1' onClick={handleSubmit}>login</button>
        </div>
    )
}

export default Login
