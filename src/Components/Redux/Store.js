import { configureStore } from "@reduxjs/toolkit"
import AddTocartSlice from './AddToCart';
import CartAndPementSlice from './CartAndPement';

const Store = configureStore({
    reducer:{
        AddToCart:AddTocartSlice,
        CartAndPement:CartAndPementSlice,
    }
})
export default Store