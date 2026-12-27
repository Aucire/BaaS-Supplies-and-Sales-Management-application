import { Outlet, Navigate } from "react-router-dom"
import { useAuthStore } from "../store/useStore"
import { HomePage } from "../features/auth/HomePage"

export const ProtectedRoutes = () => {
    const user = useAuthStore((s) => s.user)
    const checking = useAuthStore((s) => s.checking)

    if (checking) return <p>...loading</p>;
    return(
        user
        ? <Outlet />
        : <Navigate to='/LandingPage' replace />
    );
}