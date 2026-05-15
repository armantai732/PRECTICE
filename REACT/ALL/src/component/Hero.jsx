import React, { useEffect, useState } from 'react'

function Hero({search}) {

    const [product, setproduct] = useState([])
    const [page, setpage] = useState(1)


    function show() {
        fetch(`http://localhost:3000/products?_page=${page}&_limit=3`)
            .then((res) => res.json())
            .then((data) => setproduct(data))
            .catch((err) => console.log(err))
    }

    const filterdata= product.filter((item)=>
        item.name.toLowerCase().startsWith(search.toLowerCase())
    )

    useEffect(() => {
        show()
    }, [page])

    return (
        <div className='flex flex-col items-center'>
            <div className="w-full min-h-[500px] flex justify-center gap-5 items-center p-5">
                {
                    filterdata.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="border w-[300px] rounded-xl shadow-md p-4 hover:shadow-xl transition duration-300"
                            >
                                {/* Image */}
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-[150px] object-cover rounded-md"
                                />

                                {/* Product Name */}
                                <h2 className="text-lg font-semibold mt-3">
                                    {item.name}
                                </h2>

                                {/* Price */}
                                <p className="text-green-600 font-bold mt-1">
                                    ₹{item.price}
                                </p>

                                {/* Button */}
                                <button className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                                    Add to Cart
                                </button>
                            </div>
                        );
                    })
                }
            </div>
            <div className="flex justify-center items-center gap-4 mt-5">

                {/* Prev Button */}
                <button onClick={() => {
                    if (page > 1) {
                        setpage(page - 1)
                    }
                }} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 disabled:opacity-50">
                    ← Prev
                </button>

                {/* Page Number */}
                <span className="px-4 py-2 bg-blue-600 text-white rounded-lg">
                    {page}
                </span>

                {/* Next Button */}
                <button onClick={() => setpage(page + 1)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Next →
                </button>

            </div>
        </div>

    )
}

export default Hero
