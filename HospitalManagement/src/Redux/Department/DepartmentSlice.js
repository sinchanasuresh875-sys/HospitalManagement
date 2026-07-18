import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  departments: [],
};

const departmentSlice = createSlice({
  name: "department",
  initialState,

  reducers: {
    // Fetch all departments from backend
    setDepartments: (state, action) => {
      state.departments = action.payload;
    },

    // Add one department
    addDepartment: (state, action) => {
      state.departments.push(action.payload);
    },

    // Delete one department
    deleteDepartment: (state, action) => {
      state.departments = state.departments.filter(
        (dept) => dept.id !== action.payload
      );
    },
  },
});

export const {
  setDepartments,
  addDepartment,
  deleteDepartment,
} = departmentSlice.actions;

export default departmentSlice.reducer;