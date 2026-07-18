import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    appointments: [],
};

const appointmentSlice = createSlice({
    name: "appointment",
    initialState,
    reducers: {
        // Set all appointments
        setAppointments: (state, action) => {
            state.appointments = action.payload;
        },

        // Add appointment
        addAppointment: (state, action) => {
            state.appointments.push(action.payload);
        },
        // Delete appointment
        deleteAppointment: (state, action) => {
            state.appointments = state.appointments.filter(
                (appointment) => appointment.id !== action.payload
            );
        },
    },
});

export const {
    setAppointments,
    addAppointment,
    deleteAppointment,
} = appointmentSlice.actions;

export default appointmentSlice.reducer;