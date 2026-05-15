import React, { useState } from 'react'

function Hero() {

  const [search, setsearch] = useState("")

  const data = [
    {
      name: "Pizza",
      brand: "Dominose",
      img: "https://b.zmtcdn.com/data/dish_photos/acf/564a923f18d91e366c1eddaa4374aacf.jpg"
    },
    {
      name: "Burger",
      brand: "KFC",
      img: "https://b.zmtcdn.com/data/pictures/1/22267511/d11494bbc9e19eb148435a9ba20ee7ce_o2_featured_v2.jpg"
    },
    {
      name: "Dosa",
      brand: "Anna",
      img: "https://b.zmtcdn.com/data/pictures/5/21675405/8ce09a277bcdef4f3abacc945663dba2_o2_featured_v2.jpg?output-format=webp"
    },
    {
      name: "Biryani",
      brand: "haydrabadi",
      img: "https://b.zmtcdn.com/data/pictures/4/21625904/eb66a22f2c4537e2ea27179492eb8991_o2_featured_v2.jpg"
    },
    {
      name: "Panner",
      brand: "sahi",
      img: "https://b.zmtcdn.com/data/dish_photos/984/60ecd42a6840a2a2f1b81bfce3f5b984.jpg?output-format=webp"
    },
    {
      name: "Cake",
      brand: "softcake",
      img: "https://b.zmtcdn.com/data/dish_photos/5d1/47b2ec7080bbc9ae4274a80ce42f75d1.png"
    },
  ];


  const filterdata = data.filter((item) =>
    item.name.toLocaleLowerCase().startsWith(search.toLocaleLowerCase())
  )


  return (
    <div className='border border-black w-full h-screen '>
      <div className='border border-black w-full h-[70px] flex justify-around items-center'>
      <h1>logo</h1>
      <input type="text" placeholder='Search...' className='border outline-none pl-2 py-2 border-black w-[200px] ' name='search' value={search} onChange={(e)=> setsearch(e.target.value)} />
      </div>
      <div>
        {
          filterdata.map((item) => {
            return (
              <div>
                <h1>{item.name}</h1>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default Hero
