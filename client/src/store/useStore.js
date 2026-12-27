import { create } from "zustand";
import client from "../api/client";
import { clearSession, getSavedUser, saveSession } from "../api/auth";

export const useAuthStore = create((set) => ({
    user: null,
    isChecking: true,

    checkAuth: async() => {
        if (!getSavedUser) return set({user: null, checking: false})
        try {
            const { data } = await client.get("/auth/me", { skipAuthRedirect: true });
            set({ user: data, checking: false });
        } catch {
            set({ user: null, checking: false });
        }
    },

    login: async (body) => {
        const { data } = await client.post("/auth/login", body)
        saveSession(data.access_token, data.user)
        set({ user: data.user})
    },

    logout: async() => {
        clearSession()
        set({ user: null })
    },

    register: async (details) => {
        await client.post("/auth/register", details);
    },
}))