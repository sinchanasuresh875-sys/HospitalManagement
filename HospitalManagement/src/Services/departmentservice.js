import { get, post, put, remove } from "./apiservice";
import { ENDPOINTS } from "./endpoint";

export const getAllDepartments = () =>
    get(ENDPOINTS.GET_DEPARTMENTS);
export const addDepartment = (departmentData) =>
    post(ENDPOINTS.ADD_DEPARTMENT, departmentData);

export const updateDepartment = (id, departmentData) =>
    put(`${ENDPOINTS.UPDATE_DEPARTMENT}/${id}`, departmentData);

export const deleteDepartment = (id) =>
    remove(`${ENDPOINTS.DELETE_DEPARTMENT}/${id}`);