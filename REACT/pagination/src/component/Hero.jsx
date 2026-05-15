import React, { useState } from 'react'

function Hero() {

  const [value, setvalue] = useState(0)

  const handlePrev = (btn) => {
    if (value > 0) {
      setvalue(value - 1)
    }

  }

  const handleNext = (btn) => {
    setvalue(value + 1)
  }

  return (
    <div className='border border-black w-full h-screen flex justify-center flex-col items-center gap-10'>
      <div className={`text-[100px] ${value > 0 ? "text-lime-500" : "text-red-600"}`}>{value}</div>
      <div className='flex justify-center items-center gap-5'>
        <button onClick={handlePrev} className={`border border-black w-[100px] rounded-lg h-[40px]`}>Prev</button>
        <button onClick={handleNext} className='border border-black w-[100px] rounded-lg h-[40px]'>Next</button>
      </div>
    </div>
  )
}

export default Hero
