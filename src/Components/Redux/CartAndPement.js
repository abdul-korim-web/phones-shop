import { createSlice } from "@reduxjs/toolkit";
const initialState = [
  {
    id: 1,
    phoneName: "iPhone 15 Pro",
    price: 1499,
    Cartquantity: 1,
    image:
      "https://www.apple.com/newsroom/images/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/tile/Apple-iPhone-15-Pro-lineup-hero-230912.jpg.news_app_ed.jpg",
  },
  {
    id: 2,
    phoneName: "iPhone 15 Pro",
    price: 1499,
    Cartquantity: 1,
    image:
      "https://www.apple.com/newsroom/images/2023/09/apple-unveils-iphone-15-pro-and-iphone-15-pro-max/tile/Apple-iPhone-15-Pro-lineup-hero-230912.jpg.news_app_ed.jpg",
  },
];

const CartAndPementSlice = createSlice({
  name: `CartAndPementSlice`,
  initialState,
  reducers: {
    MakeCart: (state, action) => {
        console.log(action.payload);
        const isExitProduct = state.find((productId)=> productId.id ===action.payload.id)
        if (isExitProduct) {
            alert(`Product is already added`)
            
        } else{
            state.push(
              {
                Cartquantity:1,
                ...action.payload
              }
            )
            alert(`${action.payload.phoneName} Added successfully!`)

        }
    },
    IncricementCartquantity :(state,action)=>{
      
      const targetId = state.find((incriceId)=>incriceId.id===action.payload)
      if (targetId) {
        targetId.Cartquantity = targetId.Cartquantity+1

        
      }
    },
    DecrimentCartquantity:(state,action)=>{
      console.log(action.payload);
      const targetId = state.find((decq)=>decq.id===action.payload)
      if (targetId && targetId.Cartquantity>1) {
        targetId.Cartquantity = targetId.Cartquantity-1 
        
      }
    },
    RemoveFromCart:(state,action)=>{
    const RemoveItem = state.filter((item)=>item.id!==action.payload)
    return RemoveItem

  },
  },
  
});
export default CartAndPementSlice.reducer;
export const {MakeCart,IncricementCartquantity,DecrimentCartquantity,RemoveFromCart}= CartAndPementSlice.actions
