import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {}, // { productId: { product, quantity } }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action) {
      const product = action.payload;
      const id = product.id;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      } else {
        state.items[id] = { product, quantity: 1 };
      }
    },
    removeFromCart(state, action) {
      const id = action.payload;
      delete state.items[id];
    },
    incrementQty(state, action) {
      const id = action.payload;
      if (state.items[id]) state.items[id].quantity += 1;
    },
    decrementQty(state, action) {
      const id = action.payload;
      if (!state.items[id]) return;
      if (state.items[id].quantity > 1) state.items[id].quantity -= 1;
      else delete state.items[id];
    },
    clearCart(state) {
      state.items = {};
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQty,
  decrementQty,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;
