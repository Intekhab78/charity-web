// Issue #1 fix: baseURL now reads from Vite env vars, keeping it in sync with
// constantApi.js and avoiding duplicate hardcoded localhost references.
import axios from "axios";
import constantApi from "./constantApi";

const baseURL = constantApi.baseUrl.endsWith("/") ? constantApi.baseUrl : constantApi.baseUrl + "/";

export const axios_get = async (is_token = false, endPoint, params = "") => {
    const headers = {
        "Content-Type": "application/json",
    };

    if (is_token) {
        const token = localStorage.getItem("token");
        if (token) headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await axios.get(baseURL + endPoint, { headers });
        return response.data;
    } catch (error) {
        console.error("GET ERROR:", error);
        return error?.response?.data;
    }
};

export const axios_post = async (is_token = false, endPoint, params = {}) => {
    const headers = {
        "Content-Type": "application/json",
    };

    if (is_token) {
        const token = localStorage.getItem("token");
        if (token) headers.Authorization = `Bearer ${token}`;
    }

    try {
        const response = await axios.post(baseURL + endPoint, params, { headers });
        return response.data;
    } catch (error) {
        console.error("POST ERROR:", error);
        return error?.response?.data;
    }
};
