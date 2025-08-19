import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { News } from "@/store/news/types";

const STORAGE_KEY = "news";

const loadFromStorage = (): News[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveToStorage = (news: News[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(news));
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
};

export type NewsState = {
  news: News[];
  loading: boolean;
  error: string | null;
};

const initialState: NewsState = {
  news: loadFromStorage(),
  loading: false,
  error: null,
};

export const newsSlice = createSlice({
  name: "news",
  initialState,
  reducers: {
    addNews: (
      state,
      action: PayloadAction<Omit<News, "id" | "createdAt" | "updatedAt">>,
    ) => {
      const newNews: News = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      state.news.unshift(newNews);
      saveToStorage(state.news);
    },

    updateNews: (state, action: PayloadAction<News>) => {
      const index = state.news.findIndex(
        (item) => item.id === action.payload.id,
      );
      if (index !== -1) {
        state.news[index] = {
          ...action.payload,
          updatedAt: new Date().toISOString(),
        };
        saveToStorage(state.news);
      }
    },

    deleteNews: (state, action: PayloadAction<string>) => {
      state.news = state.news.filter((item) => item.id !== action.payload);
      saveToStorage(state.news);
    },
  },
});

export const { addNews, updateNews, deleteNews } = newsSlice.actions;
