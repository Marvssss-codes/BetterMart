import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartList: [], 
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const productToAdd = action.payload.product;
      const quantity = action.payload.num;
      const existing = state.cartList.find((item) => item.id === productToAdd.id);
      if (existing) {
        state.cartList = state.cartList.map((item) =>
          item.id === productToAdd.id
            ? { ...existing, qty: existing.qty + quantity }
            : item
        );
      } else {
        state.cartList.push({ ...productToAdd, qty: quantity });
      }
    },

    decreaseQty: (state, action) => {
      const target = action.payload;
      const existing = state.cartList.find((item) => item.id === target.id);
      if (!existing) return;
      if (existing.qty === 1) {
        state.cartList = state.cartList.filter((item) => item.id !== existing.id);
      } else {
        state.cartList = state.cartList.map((item) =>
          item.id === existing.id ? { ...existing, qty: existing.qty - 1 } : item
        );
      }
    },

    deleteProduct: (state, action) => {
      const target = action.payload;
      state.cartList = state.cartList.filter((item) => item.id !== target.id);
    },

    replaceCart: (state, action) => {
      const incoming = Array.isArray(action.payload) ? action.payload : [];
      state.cartList = incoming;
    },
  },
});

export const { addToCart, decreaseQty, deleteProduct, replaceCart } = cartSlice.actions;
export default cartSlice.reducer;
