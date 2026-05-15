import { data } from 'autoprefixer'
import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Hero() {


    const [page, setpage] = useState(1)
    const [product, setproduct] = useState([])


    function showData() {
        fetch(`http://localhost:3000/product?_page=${page}&_limit=2`)
            .then((res) => res.json())
            .then((data) => setproduct(data))
            .catch((err) => console.log(err))
    }

    useEffect(() => {
        showData()
    }, [page])


    return (
        <>
            <div className='min-h-[70vh] w-full flex  justify-center border border-black'>
                {
                    product.map((el) => {
                        return (
                            <div>
                                <Card style={{ width: '18rem' }} className='border border-black'>
                                    <Card.Img variant="top" src={el.image} />
                                    <Card.Body>
                                        <Card.Title>{el.title}</Card.Title>
                                        <Button variant="primary">Primary</Button>
                                    </Card.Body>
                                </Card>
                            </div>
                        )
                    })
                }

            </div>
            <div className='flex justify-center items-center gap-5'>
                <button className='border border-black w-[100px] h-[40px]' onClick={() => page > 1 && setpage(page - 1)}>Prev</button>
                {page}
                <button className='border border-black w-[100px] h-[40px]' onClick={() => page < 10 && setpage(page + 1)}>Next</button>
            </div>
        </>
    )
}

export default Hero
