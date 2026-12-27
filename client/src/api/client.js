import axios from "axios"

const client = axios.create({
    baseURL: import.meta.env.VITE_API_URL,  
    timeout: 15000,                         
});

const PUBLIC_PATHS = ["/auth/login","/auth/register", "/auth/forgot-password", "/auth/reset-password"];

// Attaching the JWT to every outgoing request
client.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// Handle expired or invalid tokens
client.interceptors.response.use(response => response, error => {
    const status = error.response?.status;
    const url = error.config?.url || "";
    const isPublic = PUBLIC_PATHS.some((path) => url.includes(path));

    if (status === 401 && !isPublic) {
        localStorage.removeItem("token")
        if (window.location.pathname !== "/login") window.location.assign("/login");
        if (!error.config?.skipAuthRedirect && window.location.pathname !== "/login") {
            window.location.assign("/login");
        }
    }

    return Promise.reject(error);  
});


export default client;