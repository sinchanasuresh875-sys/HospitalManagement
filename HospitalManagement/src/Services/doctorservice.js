import { get, post, put, remove } from "./apiservice";
import { ENDPOINTS } from "./endpoint";

export const getAllDoctors = () => get(ENDPOINTS.GET_DOCTORS);

export const addDoctor = (doctorData) =>
    post(ENDPOINTS.ADD_DOCTOR, doctorData);

export const updateDoctor = (id, doctorData) =>
    put(`${ENDPOINTS.UPDATE_DOCTOR}/${id}`, doctorData);

export const deleteDoctor = (id) =>
    remove(`${ENDPOINTS.DELETE_DOCTOR}/${id}`);