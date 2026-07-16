import { configureStore } from "@reduxjs/toolkit";
import departmentReducer from "./Department/DepartmentSlice";

export const store = configureStore({
  reducer: {
    department: departmentReducer,
  },
});