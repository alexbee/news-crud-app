import { configureStore } from "@reduxjs/toolkit";

import { authMiddleware } from "@/store/auth/middleware.ts";
import { authSlice } from "@/store/auth/slice.ts";
import { newsSlice } from "@/store/news/slice.ts";

import { api } from "../services/api";

const preloadedToken = localStorage.getItem("token");

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
    news: newsSlice.reducer,
    [api.reducerPath]: api.reducer,
  },
  preloadedState: {
    auth: { token: preloadedToken },
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware, authMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
