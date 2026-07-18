import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    patients: [],
    filteredPatients: [],
};

const patientSlice = createSlice({
    name: "patient",
    initialState,
    reducers: {
        setPatients: (state, action) => {
            state.patients = action.payload;
            state.filteredPatients = action.payload;
        },

        addPatient: (state, action) => {
            state.patients.push(action.payload);
            state.filteredPatients.push(action.payload);
        },

        deletePatient: (state, action) => {
            state.patients = state.patients.filter(
                (patient) => patient.id !== action.payload
            );

            state.filteredPatients = state.filteredPatients.filter(
                (patient) => patient.id !== action.payload
            );
        },
    },
});

export const {
    setPatients,
    addPatient,
    deletePatient,
} = patientSlice.actions;

export default patientSlice.reducer;