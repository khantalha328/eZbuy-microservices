import { configureStore } from "@reduxjs/toolkit";
import { cartSlice, authSlice, productsSlice } from "./slices/slice";

export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    auth: authSlice.reducer,
    products: productsSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
