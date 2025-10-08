import { configureStore } from "@reduxjs/toolkit"
import AddTocartSlice from './AddToCart';

const Store = configureStore({
    reducer:{
        AddToCart:AddTocartSlice
    }
})
export default Store