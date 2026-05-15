import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Secound from './component/Secound'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Secound />
    </>
  )
}

export default App
