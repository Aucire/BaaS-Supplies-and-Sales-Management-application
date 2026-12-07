import { Route, Routes } from "react-router-dom"
import { HomePage } from "../features/auth/HomePage"

export const AppRoutes = () => {
    return (
    <>
        <Routes>
            <Route path="/" element={<HomePage />}/>
        </Routes>
    </>
    )
}
