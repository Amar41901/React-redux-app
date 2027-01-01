import { createSlice } from "@reduxjs/toolkit";

export const products_json = [
    {product_id:101, product_name:"Gadgets", stock:200, status:"active"},
    {product_id:102, product_name:"Clothes", stock:100, status:"active"},
    {product_id:103, product_name:"Mobiles", stock:0, status:"de-active"},
    {product_id:104, product_name:"Electronics", stock:400, status:"active"}
];

const initialState = {
    items: products_json,
    selectedProduct: null
  }

const productSlice = createSlice({
    name:'product',
    initialState,
    reducers:{
        fetchName: (state, action) => {
            const found = state.items.find(
                (ele) => ele.product_id === action.payload
            );
            state.selectedProduct = found || null;
        }
    }
});

export const {fetchName} = productSlice.actions;

export default productSlice.reducer;
