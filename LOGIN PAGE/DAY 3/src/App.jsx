import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './component/Nav'
import { Route, Routes, useLocation } from 'react-router'
import Login from './component/Login'
import Signup from './component/Signup'

function App() {
  const [count, setCount] = useState(0)
  const location = useLocation()

  

  return (
    <>
      {location.pathname==="/" && <Nav />}
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />}/>
      </Routes>
    </>
  )
}

export default App
