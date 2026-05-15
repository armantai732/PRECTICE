import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './component/Nav'
import { Route, Routes, useLocation } from 'react-router'
import About from './component/About'
import Hero from './component/Hero'
import Like from './component/Like'
import Buynow from './component/Buynow'

function App() {
  const [count, setCount] = useState(0)
  const [search, setsearch] = useState("")
  const location = useLocation()
  

  return (
    <>
      <Nav setsearch={setsearch} />
      <Routes>
        <Route path='/About' element={<About />} />
        <Route path='/Like' element={<Like />} />
        <Route path='/Buynow' element={<Buynow />} />
      </Routes>
      {location.pathname === "/" && <Hero search={search} />}
    </>
  )
}

export default App
