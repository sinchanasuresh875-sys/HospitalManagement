import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  departments: [
    {
      id: 1,
      departmentName: "Cardiology",
    },
    {
      id: 2,
      departmentName: "Neurology",
    },
    {
      id: 3,
      departmentName: "Orthopedics",
    },
  ],
};

const departmentSlice = createSlice({
  name: "department",
  initialState,

  reducers: {
    addDepartment: (state, action) => {
  state.departments.push(action.payload);
},
    deleteDepartment: (state, action) => {
      state.departments = state.departments.filter(
        (dept) => dept.id !== action.payload
      );
    },

    editDepartment: (state, action) => {
      const { id, departmentName } = action.payload;

      const department = state.departments.find(
        (dept) => dept.id === id
      );

      if (department) {
        department.departmentName = departmentName;
      }
    },
  },
});

export const {
  deleteDepartment,
  addDepartment,
} = departmentSlice.actions;

export default departmentSlice.reducer;