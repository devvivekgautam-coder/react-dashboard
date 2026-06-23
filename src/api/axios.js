import axios from "axios";

const api = axios.create({
    baseURL: "https://backend-auth-gdiz.onrender.com",
});

export default api;