import React from 'react'

function Secound() {
    return (
        <div className='w-full border border-black h-[300px] flex items-center justify-around'>
            <div className='border border-black relative group'>
                <div className='border border-black w-[200px] h-[200px] flex items-center justify-center'>
                    1
                </div>
                <h1 className='absolute top-[55%] left-[42%] opacity-0 group-hover:opacity-100 transition duration-500'>Hello</h1>
            </div>
        </div>
    )
}

export default Secound
