import axios from "axios";

const api = axios.create({
    baseURL: "http://192.168.1.54:8080",
});

// Add JWT Token to every request
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Handle Unauthorized Responses
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/";
        }

        return Promise.reject(error);
    }
);

export const get = (url) => api.get(url);

export const post = (url, data) => api.post(url, data);

export const put = (url, data) => api.put(url, data);

export const remove = (url) => api.delete(url);

export default api;