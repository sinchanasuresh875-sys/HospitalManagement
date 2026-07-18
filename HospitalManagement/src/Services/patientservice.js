import { get, post, put, remove } from "./apiservice";
import { ENDPOINTS } from "./endpoint";

export const getAllPatients = () => {
    return get(ENDPOINTS.GET_PATIENTS);
};

export const getPatientById = (id) => {
    return get(ENDPOINTS.GET_PATIENT_BY_ID.replace("{id}", id));
};

export const addPatient = (patientData) => {
    return post(ENDPOINTS.ADD_PATIENT, patientData);
};

export const deletePatient = (id) => {
    return remove(
        ENDPOINTS.DELETE_PATIENT.replace("{id}", id)
    );
};
