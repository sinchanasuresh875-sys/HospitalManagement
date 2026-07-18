import { ENDPOINTS } from "./endpoint";
import { get, post, put, remove } from "./apiservice";

// Get all appointments
export const getAllAppointments = () => {
    return get(ENDPOINTS.GET_APPOINTMENTS);
};

// Add appointment
export const addAppointment = (appointmentData) => {
    return post(ENDPOINTS.ADD_APPOINTMENT, appointmentData);
};

// Delete appointment
export const deleteAppointment = (id) => {
    return remove(
        ENDPOINTS.DELETE_APPOINTMENT.replace("{id}", id)
    );
};