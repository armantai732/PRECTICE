import React, { useEffect, useState } from 'react';

function Hero() {
  const [page, setPage] = useState(1);
  const [product, setProduct] = useState([]);
  const [add, setadd] = useState([])
  const [showbuy, setshowbuy] = useState(null)

  const showData = () => {
    fetch(`https://clothes-api-ccux.onrender.com/products?_page=${page}&_limit=3`)
      .then((res) => res.json())
      .then((data) => setProduct(data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    showData();
  }, [page]);


  function addtocart(item) {
    let cartData = JSON.parse(localStorage.getItem("cart")) || [];
    cartData.push(item);
    localStorage.setItem("cart", JSON.stringify(cartData));
    setadd(cartData)
    setshowbuy(item);
  }


  function buynow() {
    alert("Order Placed Successfully 🎉")
    setshowbuy(null)
  }

  return (
    <div className={` max-w-5xl mx-auto  flex h-[100vh] flex-col items-center justify-center gap-8`}>
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full">
        {product.map((el) => (
          <div
            key={el.id}
            className="border rounded-lg shadow-lg p-4 flex flex-col justify-between hover:scale-105 transition-transform duration-300"
          >
            <div>
              <h2 className="text-lg font-bold mb-2">{el.title}</h2>
              <p className="text-sm text-gray-600">Brand: {el.brand}</p>
              <p className="text-sm text-gray-600">Category: {el.category}</p>
              <p className="text-md font-semibold mt-2">₹{el.price}</p>
            </div>
            <button
              className="mt-4 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
              onClick={() => addtocart(el)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center gap-4 mt-6">
        <button
          className="px-4 py-1 border rounded disabled:opacity-50"
          onClick={() => page > 1 && setPage(page - 1)}
          disabled={page === 1}
        >
          Prev
        </button>

        <div className='flex gap-3 items-center'>
          <button
            onClick={() => setPage(page)}
            className={`px-3 py-1 border rounded transition-colors ${page === page ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'
              }`}
          >
            {page}
          </button>
          <button
            onClick={() => setPage(page + 1)}
            className={`px-3 py-1 border rounded transition-colors ${page + 1 === page ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'
              }`}
          >
            {page + 1}
          </button>
          <button
            onClick={() => setPage(page + 2)}
            className={`px-3 py-1 border rounded transition-colors ${page + 2 === page ? 'bg-blue-500 text-white' : 'hover:bg-gray-200'
              }`}
          >
            {page + 2}
          </button>
        </div>

        <button
          className="px-4 py-1 border rounded"
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>



      {showbuy && (
        <div className="fixed inset-0 flex items-center justify-center z-50">

          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>

          {/* Buy Card */}
          <div className="relative bg-white w-[350px] rounded-xl shadow-2xl p-6 text-center animate-fadeIn">
            <h2 className="text-xl font-bold mb-4">Confirm Purchase</h2>

            <h3 className="font-semibold">{showbuy.title}</h3>
            <p className="text-gray-500 mb-2">{showbuy.brand}</p>
            <p className="text-lg font-bold mb-4">₹{showbuy.price}</p>

            <div className="flex justify-center gap-4">
              <button
                onClick={buynow}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Buy Now
              </button>

              <button
                onClick={() => setshowbuy(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default Hero;