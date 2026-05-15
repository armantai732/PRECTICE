import React, { useState, useEffect } from 'react'

function Hero() {


    const [page, setpage] = useState(1)
    const [product, setproduct] = useState([])


    function showData() {
        fetch(`http://localhost:3000/product?_page=${page}&_limit=4`)
            .then((res) => res.json())
            .then((data) => setproduct(data))
            .catch((err) => console.log(err))
    }


    useEffect(() => {
        showData()
    }, [page])

    return (
        <div>
            <div>
                {
                    product.map((el) => {
                        return (
                            <div>
                                <h1>{el.id}</h1>
                            </div>
                        )
                    })
                }
            </div>
            <div>
                <button onClick={() => setpage(page - 1)}>Prev</button>
                <button onClick={() => setpage(page + 1)}>Next</button>
            </div>
        </div>
    )
}

export default Hero
