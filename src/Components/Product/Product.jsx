import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MakeCart } from '../Redux/CartAndPement';


const Product = () => {
  const dispatch = useDispatch();
  const Phoneitem = useSelector((state) => state.AddToCart);

  useEffect(() => {
    document.title = "Products | Phone Shop";
  }, []);

  /// add To cart 
  const handelAddCart = (phone)=>{
    dispatch(MakeCart(phone))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        Buy Your Best Phone
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {Phoneitem.map((phone) => (
          <div
            key={phone.id}
            className="bg-white rounded-2xl shadow-md p-4 flex flex-col items-center hover:shadow-xl transition"
          >
            <img
              src={phone.image}
              alt={phone.phoneName}
              className="w-full h-48 object-cover rounded-xl mb-4"
            />
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {phone.phoneName}
            </h3>
            <p className="text-gray-600 font-bold mb-4">${phone.price}</p>
            <button
              onClick={() =>handelAddCart(phone)}
              className="bg-indigo-600 cursor-pointer text-white px-4 py-2 rounded-xl hover:bg-indigo-700"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Product;
