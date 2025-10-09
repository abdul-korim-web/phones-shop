import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  DecrimentCartquantity,
  IncricementCartquantity,
  RemoveFromCart,
} from "../Redux/CartAndPement";

const CartAndPement = () => {
  const CartItems = useSelector((state) => state.CartAndPement);
  const dispatch = useDispatch();
  //handelincriment
  const handelincriment = (productId) => {
    dispatch(IncricementCartquantity(productId));
  };
  //handelDecriment
  const handelDecriment = (productId) => {
    dispatch(DecrimentCartquantity(productId));
  };
  //handelRemove
  const handelRemove = (productId)=>{
    dispatch(RemoveFromCart(productId))
  }

  return (
    <section className="min-h-screen bg-gray-50 py-10 px-6">
      <h2 className="text-3xl font-bold text-indigo-700 text-center mb-8">
        🛒 Your Cart
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {/* 🧾 Cart List Section */}
        <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6">
          {CartItems.length > 0 ? (
            CartItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center border-b border-gray-200 py-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    className="w-20 h-20 object-cover rounded-xl border"
                    src={item.image}
                    alt={item.phoneName}
                  />
                  <div>
                    <h2 className="font-semibold text-gray-800 text-lg">
                      {item.phoneName}
                    </h2>
                    <p className="text-indigo-600 font-bold">${item.price}</p>
                  </div>
                </div>

                {/* Quantity + Remove */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => handelDecriment(item.id)}
                    className="bg-gray-200 px-3 py-1 rounded-lg cursor-pointer hover:bg-gray-300 transition"
                  >
                    <i className="fa-solid fa-minus"></i>
                  </button>

                  <span className="text-lg font-semibold">
                    {item.Cartquantity}
                  </span>

                  <button
                    onClick={() => handelincriment(item.id)}
                    className="bg-indigo-500 text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition"
                  >
                    <i className="fa-solid fa-plus"></i>
                  </button>

                  <button
                    onClick={() => handelRemove(item.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                  >
                    <i className="fa-solid fa-trash"></i>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-500 py-10">
              Your cart is empty 🛍️
            </p>
          )}
        </div>

        {/* 💳 Payment Summary Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            Order Summary
          </h3>

          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold text-gray-800">$2400</span>
          </div>

          <div className="flex justify-between mb-2">
            <span className="text-gray-600">Shipping</span>
            <span className="font-semibold text-gray-800">$20</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between text-xl font-bold text-indigo-700 mb-6">
            <span>Total</span>
            <span>$2420</span>
          </div>

          <button className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition">
            Proceed to Payment
          </button>
        </div>
      </div>
    </section>
  );
};

export default CartAndPement;
