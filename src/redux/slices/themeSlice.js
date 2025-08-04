// redux/slices/themeSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialMode =
  typeof window !== "undefined"
    ? localStorage.getItem("theme_mode") || "light"
    : "light";

const themeSlice = createSlice({
  name: "theme",
  initialState: {
    mode: initialMode,
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      if (typeof window !== "undefined") {
        localStorage.setItem("theme_mode", state.mode);
      }
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      if (typeof window !== "undefined") {
        localStorage.setItem("theme_mode", action.payload);
      }
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export let themeReducer = themeSlice.reducer;
