import { data } from 'autoprefixer';
import React, { useEffect, useState } from 'react'

function Hero() {

    const [page, setpage] = useState(1);
    const [product, setproduct] = useState([])
    const [totalpage, settotalpage] = useState(1)

    function showData() {
        fetch(`http://localhost:3000/products?_page=${page}&_limit=9`)
            .then((res) => res.json())
            .then((data) => setproduct(data))
            .catch((err) => console.log(err))
    }



    function scrollToTop() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }


    useEffect(() => {
        showData()
        scrollToTop()
    }, [page])

    return (
        <main className='min-h-[100vh] w-full flex flex-col items-center bg-gray-100 py-10'>

            <div className='w-[60%] flex flex-wrap justify-center items-center gap-8'>

                {
                    product.map((el) => {
                        return (
                            <div className='bg-white rounded-2xl shadow-lg w-[250px] h-[350px] overflow-hidden transform transition duration-300 hover:scale-105 hover:shadow-2xl'>

                                <div className='h-[60%] overflow-hidden flex justify-center items-center'>
                                    <img
                                        className='h-[180px] w-[90%] rounded-md transition duration-300 hover:scale-110'
                                        src={el.image}
                                        alt=""
                                    />
                                </div>

                                <div className='pl-3 pr-3 pt-2 h-[40%] flex flex-col justify-between'>
                                    <div>
                                        <h1 className='font-semibold text-sm line-clamp-1'>{el.title}</h1>
                                        <p className='mt-1 text-green-600 font-bold'>₹ {el.price}</p>
                                        <p className='text-xs text-gray-500'>{el.category}</p>
                                        <button className='px-2 mt-2 bg-black text-white py-1 rounded-lg transition duration-300 hover:bg-gray-800 active:scale-95'>
                                            Buy Now
                                        </button>
                                    </div>


                                </div>

                            </div>
                        )
                    })
                }

            </div>

            <div className='mt-10 flex items-center gap-6'>

                <button
                    className='px-4 py-2 bg-white border border-black rounded-lg transition duration-300 hover:bg-black hover:text-white disabled:opacity-40'
                    disabled={page === 1}
                    onClick={() => page > 1 && setpage(page - 1)}
                >
                    Prev
                </button>

                <span className='text-lg font-semibold'>{page}</span>

                <button
                    className='px-4 py-2 bg-black text-white rounded-lg transition duration-300 hover:bg-gray-800 active:scale-95'
                    onClick={() => page < 4 && setpage(page + 1)}
                >
                    Next
                </button>

            </div>

        </main>
    )
}

export default Hero
