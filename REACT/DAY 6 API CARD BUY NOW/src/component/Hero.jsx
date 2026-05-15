import React, { useEffect, useState } from 'react'

function Hero() {

  const [page, setpage] = useState(1)
  const [product, setproduct] = useState([])

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)

  const [showPayment, setShowPayment] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("")

  const [cardNumber, setCardNumber] = useState("")
  const [cardName, setCardName] = useState("")
  const [expiry, setExpiry] = useState("")
  const [cvv, setCvv] = useState("")

  const [upiId, setUpiId] = useState("")
  const [bank, setBank] = useState("")

  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)

  function showData() {
    fetch(`https://clothes-api-ccux.onrender.com/products?_page=${page}&_limit=3`)
      .then((res) => res.json())
      .then((data) => setproduct(data))
      .catch((err) => console.log(err))
  }

  useEffect(() => {
    showData()
  }, [page])

  const totalAmount = selectedProduct ? selectedProduct.price * quantity : 0

  const resetPayment = () => {
    setPaymentMethod("")
    setCardNumber("")
    setCardName("")
    setExpiry("")
    setCvv("")
    setUpiId("")
    setBank("")
  }

  return (
    <main className='w-full min-h-screen bg-gradient-to-r from-purple-500 to-indigo-600 p-10'>

      <h1 className='text-4xl text-white font-bold text-center mb-8'>
        🛍️ Product Collection
      </h1>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
        {product.map((el) => (
          <div key={el.id} className='bg-white rounded-xl shadow-lg p-6'>
            <h1 className='text-xl font-bold mb-2'>{el.title}</h1>
            <p>Brand: {el.brand}</p>
            <p className='text-green-600 font-semibold'>₹ {el.price}</p>
            <p className='capitalize'>Category: {el.category}</p>

            <button
              onClick={() => {
                setSelectedProduct(el)
                setQuantity(1)
              }}
              className='mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg'
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'>
          <div className='bg-white p-6 rounded-xl w-[90%] md:w-[600px] relative'>

            <button
              onClick={() => setSelectedProduct(null)}
              className='absolute top-3 right-3 text-red-500'
            >✖</button>

            <div className='flex flex-col md:flex-row gap-6'>
              <img
                src={`https://picsum.photos/300/300?random=${selectedProduct.id}`}
                alt="product"
                className='w-full md:w-[250px] rounded-lg'
              />

              <div>
                <h2 className='text-2xl font-bold'>{selectedProduct.title}</h2>
                <p>Brand: {selectedProduct.brand}</p>
                <p className='text-green-600 font-bold'>₹ {selectedProduct.price}</p>

                {/* Quantity */}
                <div className='mt-4 flex items-center gap-4'>
                  <button
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    className='bg-red-500 text-white w-10 h-10 rounded-lg'
                  >−</button>

                  <span className='font-bold'>{quantity}</span>

                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className='bg-green-500 text-white w-10 h-10 rounded-lg'
                  >+</button>
                </div>

                <button
                  onClick={() => setShowPayment(true)}
                  className='mt-6 w-full bg-green-600 text-white py-2 rounded-lg'
                >
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENT MODAL */}
      {showPayment && selectedProduct && (
        <div className='fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50'>
          <div className='bg-white p-6 rounded-xl w-[90%] md:w-[500px] relative'>

            <button
              onClick={() => {
                setShowPayment(false)
                resetPayment()
              }}
              className='absolute top-3 right-3 text-red-500'
            >✖</button>

            <h2 className='text-2xl font-bold text-center mb-4'>
              Select Payment Method
            </h2>

            <p className="text-center text-green-600 font-semibold mb-4">
              Total Amount: ₹ {totalAmount}
            </p>

            {/* PAYMENT OPTIONS */}
            <div className="flex flex-col gap-3 mb-4">
              {["Credit / Debit Card", "UPI", "Net Banking", "Cash on Delivery"].map(method => (
                <button
                  key={method}
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3 rounded-lg border ${
                    paymentMethod === method
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100"
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>

            {/* Dynamic Forms */}
            {paymentMethod === "UPI" && (
              <input
                type="text"
                placeholder="Enter UPI ID"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="border p-2 rounded w-full mb-3"
              />
            )}

            {paymentMethod === "Net Banking" && (
              <select
                value={bank}
                onChange={(e) => setBank(e.target.value)}
                className="border p-2 rounded w-full mb-3"
              >
                <option value="">Select Bank</option>
                <option>HDFC</option>
                <option>SBI</option>
                <option>ICICI</option>
                <option>Axis</option>
              </select>
            )}

            {/* Processing */}
            {processing && (
              <p className="text-center text-blue-600 font-semibold mt-4">
                Processing Payment...
              </p>
            )}

            {success && (
              <p className="text-center text-green-600 font-bold mt-4">
                🎉 Payment Successful!
              </p>
            )}

            <button
              disabled={!paymentMethod || processing}
              onClick={() => {
                setProcessing(true)
                setTimeout(() => {
                  setProcessing(false)
                  setSuccess(true)
                  setTimeout(() => {
                    setSuccess(false)
                    setShowPayment(false)
                    setSelectedProduct(null)
                    resetPayment()
                  }, 2000)
                }, 2000)
              }}
              className={`mt-6 w-full py-2 rounded-lg text-white ${
                paymentMethod
                  ? "bg-green-600"
                  : "bg-gray-400"
              }`}
            >
              Confirm Payment
            </button>

          </div>
        </div>
      )}

    </main>
  )
}

export default Hero