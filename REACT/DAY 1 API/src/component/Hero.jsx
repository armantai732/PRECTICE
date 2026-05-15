import { useEffect } from "react"
import React, { useState, useEffect } from 'react'
import ProductData from '../data.json'

function Hero() {

    const [product, setproduct] = useState([]);
    const [selected, setselected] = useState("all")


    useState(() => {
        setproduct(ProductData.product)
    }, [])


    const filterData =
        selected === "all"
            ? product
            : product.filter((item) => item.category === selected)


    return (
        <div className='h-[700px] w-full border border-black'>
            {
                filterData.map((item) => (
                    <div className="flex flex-col bg-white shadow-md w-72">
                        <img className='w-72 h-48 object-cover'
                            src={Image}
                            alt="image" />
                        <div className="p-4 text-sm">
                            <p className="text-slate-600">{item.price}</p>
                            <p className="text-slate-800 text-base font-medium my-1.5">{item.title}</p>
                            <p className="text-slate-500">{item.description}</p>
                            <div className="grid grid-cols-2 gap-2 mt-3">
                                <button className="bg-slate-100 text-slate-600 py-2" onClick={() => addToCart(item)}>
                                    {item.add}
                                </button>
                                <button className="bg-slate-800 text-white py-2">
                                    {item.buy}
                                </button>
                            </div>
                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Hero
