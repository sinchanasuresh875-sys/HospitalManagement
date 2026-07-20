import { get } from "./apiservice";
import { ENDPOINTS } from "./endpoint";

export const getDashboard = () => {
  return get(ENDPOINTS.GET_DASHBOARD);
};