import { createSlice } from "@reduxjs/toolkit";

const productSlice = createSlice({
    name:"product",
    initialState:{
        products:[]
    },
    reducers:{
        setProductDetails:(state,action)=>{
            state.products = action.payload
        }
    }
})

export const {setProductDetails} = productSlice.actions
export default productSlice.reducer