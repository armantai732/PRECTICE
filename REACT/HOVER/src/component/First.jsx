import React from 'react'

function First() {
    return (
        <div className='h-[300px] w-full border border-black flex items-center justify-around'>
            <div className='relative group'>
                <div className='border border-black w-[200px] h-[200px]'>
                    1
                </div>
                <div className='absolute top-[45%] left-[45%] opacity-0 group-hover:opacity-100 transition duration-500'>
                    <h1>jdfb</h1>
                </div>
            </div>
        </div>
    )
}

export default First
