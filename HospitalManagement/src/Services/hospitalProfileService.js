import { get, post, put } from "./apiservice";
import { ENDPOINTS } from "./endpoint";

export const getHospitalProfile = () =>
    get(ENDPOINTS.GET_HOSPITAL_PROFILE);

export const saveHospitalProfile = (data) =>
    post(ENDPOINTS.SAVE_HOSPITAL_PROFILE, data);

export const updateHospitalProfile = (data) =>
    put(ENDPOINTS.UPDATE_HOSPITAL_PROFILE, data);