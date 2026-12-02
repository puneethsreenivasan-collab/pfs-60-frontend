import { createSlice } from "@reduxjs/toolkit";

let initialState = { cart: [] };
const CreateSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);
    },
    removeFromCart: (state, action) => {
      state.cart = state.cart.filter((x) => {
        return x.id !== action.payload;
      });
    },
  },
});


export const { addToCart, removeFromCart } = CreateSlice.actions;
export default CreateSlice.reducer;
