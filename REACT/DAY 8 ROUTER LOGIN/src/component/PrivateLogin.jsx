import React, { useState } from 'react'
import { Navigate } from 'react-router-dom'

function PrivateLogin({children}) {

    const isLogin= localStorage.getItem("isLogin")

    if(!isLogin){
        return <Navigate  to={"/login"}/>
    }

    return children

}

export default PrivateLogin
