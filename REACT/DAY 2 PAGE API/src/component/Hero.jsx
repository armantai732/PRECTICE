import React, { useEffect, useState } from "react";

function Hero() {

  const [page, setpage] = useState(1);
  const [product, setProduct] = useState([]);
  const limit = 2; // per page kitne product dikhane hai

  useEffect(() => {
    fetch(`http://localhost:3000/product?_page=${page}&_limit=${limit}`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  }, [page]);

  return (
    <div className="p-5">

      {/* Product List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {product.map((el) => (
          <div
            key={el.id}
            className="border border-black rounded-lg p-4 shadow-md"
          >
            <img
              src={el.image}
              alt={el.title}
              className="w-[150px] h-[150px] object-contain mx-auto"
            />
            <h2 className="font-bold mt-3">{el.title}</h2>
            <p className="text-green-600 font-semibold">₹ {el.price}</p>
            <p className="text-sm text-gray-600">{el.category}</p>
          </div>
        ))}
      </div>

      {/* Pagination Buttons */}
      <div className="flex justify-center items-center gap-4 mt-6">

        <button
          disabled={page === 1}
          className="border border-black px-4 py-2 rounded disabled:opacity-50"
          onClick={() => setpage(page - 1)}
        >
          Prev
        </button>

        <span className="font-bold text-lg">{page}</span>

        <button
          disabled={product.length < limit}
          className="border border-black px-4 py-2 rounded disabled:opacity-50"
          onClick={() => setpage(page + 1)}
        >
          Next
        </button>

      </div>
    </div>
  );
}

export default Hero;
