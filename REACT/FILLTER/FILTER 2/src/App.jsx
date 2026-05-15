import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './component/nav'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Hero from './component/hero'

function App() {
  const [count, setCount] = useState(0)
  const [search, setSearch] = useState("")


  const location=useLocation()

  return (
    <>
      <Nav search={search} setsearch={setSearch} />
      <Routes>
        <Route path='/'>Home</Route>
        <Route path='/about' element="about">about</Route>
        <Route path='/contact' element="contact">contact</Route>
        <Route path='/footer' element="footer">footer</Route>
      </Routes>
      {location.pathname==="/" && <Hero search={search}/>}
      
    </>
  )
}

export default App
