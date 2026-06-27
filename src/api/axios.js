import axios from "axios";

const api = axios.create({
    baseURL: "https://backend-auth-gdiz.onrender.com/api",
});

export default api;