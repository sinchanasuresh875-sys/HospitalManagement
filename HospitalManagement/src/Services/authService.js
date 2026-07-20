import axios from "axios";

const BASE_URL = "http://192.168.1.54:8080/api/auth";


export const login = async (data) => {

    console.log(`${BASE_URL}/login`);

    const response = await axios.post(
        `${BASE_URL}/login`,
        data
    );

    return response.data;
};



export const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("role");

};