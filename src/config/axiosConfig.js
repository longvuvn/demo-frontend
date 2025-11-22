import { error } from "ajv/dist/vocabularies/applicator/dependencies";
import axios from "axios";


export const api = axios.create({
    baseURL: "https://jsonplaceholder.typicode.com",
    responseType: "json",
    timeout: 5000,
    header: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
)

api.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        const status = error.response?.status;

        if (status === 400) {
            console.log("Bad Request")
        } else if (status >= 500) {
            console.log("Server đang lỗi. Vui lòng thử lại sau.")
        }
    }
)

