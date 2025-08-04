import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../slices/authSlice";
import { jobsReducer } from "../slices/jobsSlice";
import { themeReducer } from "../slices/themeSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    jobs: jobsReducer,
    theme: themeReducer,
  },
});

export default store;
