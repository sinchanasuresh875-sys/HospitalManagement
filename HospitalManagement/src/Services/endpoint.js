const BASE_URL = "http://192.168.1.54:8080";

export const ENDPOINTS = {
    // Authentication
    LOGIN: `${BASE_URL}/api/auth/login`,
    LOGOUT: `${BASE_URL}/api/auth/logout`,

    // Doctor
    GET_DOCTORS: `${BASE_URL}/api/doctors`,
    ADD_DOCTOR: `${BASE_URL}/api/doctors`,
    DELETE_DOCTOR: `${BASE_URL}/api/doctors`,

    // Department
    GET_DEPARTMENTS: `${BASE_URL}/api/departments`,
    ADD_DEPARTMENT: `${BASE_URL}/api/departments`,
    DELETE_DEPARTMENT: `${BASE_URL}/api/departments`,

    // Patient
    GET_PATIENTS: `${BASE_URL}/api/patients`,
    GET_PATIENT_BY_ID: `${BASE_URL}/api/patients/{id}`,
    ADD_PATIENT: `${BASE_URL}/api/patients`,
    DELETE_PATIENT: `${BASE_URL}/api/patients/{id}`,

    // Appointment
    GET_APPOINTMENTS: `${BASE_URL}/api/appointments`,
    ADD_APPOINTMENT: `${BASE_URL}/api/appointments`,
    DELETE_APPOINTMENT: `${BASE_URL}/api/appointments/{id}`,

    // Hospital Profile
    GET_HOSPITAL_PROFILE: `${BASE_URL}/api/hospital-profile`,
    SAVE_HOSPITAL_PROFILE: `${BASE_URL}/api/hospital-profile`,
    UPDATE_HOSPITAL_PROFILE: `${BASE_URL}/api/hospital-profile`,

    GET_DASHBOARD: `${BASE_URL}/api/dashboard`,
};