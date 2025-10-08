import { createSlice } from "@reduxjs/toolkit";
const initialState = [
  {
    id: 1,
    phoneName: "iPhone 15 Pro",
    price: 1499,
    quantity: 1,
    image: "https://www.apple.com/newsroom/images/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/tile/Apple-iPhone-15-Pro-lineup-hero-230912.jpg.news_app_ed.jpg"
  },
  {
    id: 2,
    phoneName: "Samsung Galaxy S24",
    price: 1299,
    quantity: 1,
    image: "https://www.mobiledokan.com/media/samsung-galaxy-s24-ultra-titanium-gray-official-image.webp"
  },
  {
    id: 3,
    phoneName: "Google Pixel 9",
    price: 1199,
    quantity: 1,
    image: "https://m.media-amazon.com/images/I/712n8i9spML._AC_SL1500_.jpg" 
  },
  {
    id: 4,
    phoneName: "OnePlus 12",
    price: 1099,
    quantity: 1,
    image: "https://www.mobiledokan.com/media/oneplus-12-flowy-emerald-official-image_2.webp"
  },
  {
    id: 5,
    phoneName: "Xiaomi 14 Ultra",
    price: 999,
    quantity: 1,
    image: "https://diamu.com.bd/wp-content/uploads/2024/04/Xiaomi-14-Ultra-5G-2.jpg"
  },
  {
    id: 6,
    phoneName: "Samsung Galaxy Z Fold 6",
    price: 1999,
    quantity: 1,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeQSt7336YzlDqwywaFLPOGwWBf8AU7Ft2mg&s"
  },
  
];


const AddTocartSlice= createSlice({
    name:`AddToCart`,
    initialState,
    reducers:{
        addproduct:(state,action)=>{
          console.log(action.payload);
            state.push({
                id:state.length>0 ? state[state.length-1].id+1 :1,
                ...action.payload
            })
        }

    }


})
export default AddTocartSlice.reducer
export const {addproduct} = AddTocartSlice.actions