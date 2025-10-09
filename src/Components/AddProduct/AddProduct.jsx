import React, { useEffect } from 'react';
import { useForm } from "react-hook-form";
import { useDispatch } from 'react-redux';
import { addproduct } from '../Redux/AddToCart';

const AddProduct = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  let dispatch = useDispatch()

  const onSubmit = (data) => {
    
      dispatch(addproduct(data))
      alert(`${data.phoneName} Has been Added. Check On product Store`);

    
  };
  // // heading change  
  useEffect(()=>{
    document.title=`Add Product`
  },[])

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <h2 className="text-3xl font-bold text-indigo-700 mb-8">➕ Add New Product</h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md"
      >
        {/* Product Name */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Product Name</label>
          <input
            {...register("phoneName", { required: true })}
            type="text"
            placeholder="Enter phone name"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {errors.phoneName && <span className="text-red-500">Product Name is required</span>}
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Price</label>
          <input
            {...register("price", { required: true, min: 1 })}
            type="number"
            placeholder="Enter price"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {errors.price && <span className="text-red-500">Price must be greater than 0</span>}
        </div>

        {/* Image URL */}
        <div className="mb-4">
          <label className="block text-gray-700 font-semibold mb-2">Image URL</label>
          <input
            {...register("image", { required: true })}
            type="text"
            placeholder="Enter image link"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {errors.image && <span className="text-red-500">Image URL is required</span>}
        </div>

        {/* Quantity */}
        <div className="mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Quantity</label>
          <input
            {...register("quantity", { required: true, min: 1 })}
            type="number"
            placeholder="Enter quantity"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          {errors.quantity && <span className="text-red-500">Quantity must be at least 1</span>}
        </div>

        {/* Add Button */}
        <button
          type="submit"
          className="w-full cursor-pointer bg-indigo-600 text-white font-semibold py-2 rounded-xl hover:bg-indigo-700 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
