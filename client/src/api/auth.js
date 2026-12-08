import client from "./client";

export const login = (body) => client.post("/auth/login", body)

export const register = (body) => client.post("/auth/register", body)
export const twoFactorAuthToken = (body) => client.post("/auth/twoFactorAuthToken", body)

export const verifyResetEmail = (body) => client.post("/auth/forgot_password/verify_email", body)
export const resetPassword = (body) => client.post("/auth/forgot_password/reset_password", body)

export const saveSession = (token, user) => {
    localStorage.setItem("supply_hub_token", token);
    localStorage.setItem("supply_hub_user", JSON.stringify(user));
};

export const getSavedToken = () => localStorage.getItem("supply_hub_token");

export const getSavedUser = () => {
    if (!getSavedToken()) return null;
    try {
        const saved = localStorage.getItem("supply_hub_user");
        return saved ? JSON.parse(saved) : null;
    }catch {
        return null;
    }
};
export const clearSession = () => {
    localStorage.removeItem("supply_hub_token");
    localStorage.removeItem("supply_hub_user");
};