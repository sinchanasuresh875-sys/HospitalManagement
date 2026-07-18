import { createSlice } from "@reduxjs/toolkit";


const initialState = {
    doctors: []
};


const doctorSlice = createSlice({

    name: "doctor",

    initialState,

    reducers: {


        // Store backend data
        setDoctors: (state, action) => {
            state.doctors = action.payload;
        },


        // Add doctor
        addDoctor: (state, action) => {
            state.doctors.push(action.payload);
        },


        // Delete doctor
        deleteDoctor: (state, action) => {

            state.doctors = state.doctors.filter(
                (doctor) => doctor.id !== action.payload
            );

        }

    }

});


export const {
    setDoctors,
    addDoctor,
    deleteDoctor

} = doctorSlice.actions;


export default doctorSlice.reducer;