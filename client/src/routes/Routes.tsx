import { Route, Routes, } from "react-router-dom"
// import { HomePage } from "../features/auth/HomePage"
import { Dashboard } from "../features/Dashboard/Dashboard"
import { Inventory } from "../features/Inventory/Inventory"
import { Supply } from "../features/Supply Management/Supply"
import { Sales } from "../features/Sales Management/Sales"
import { Invoices } from "../features/Finance/Invoices"
import { Reports } from "../features/Reports/Reports"
import { About } from "../components/About"
import { ProtectedRoutes } from "../utils/ProtectedRoutes"
import { Profile } from "../components/Profile"

export const AppRoutes = () => {
    return (
    <>
    <Routes>
        <Route element = { <ProtectedRoutes /> }>
            <Route path="/profile" element={<Profile />}/>

            <Route path="/" element={<Dashboard />}/>
            <Route path="/inventory" element={<Inventory />}/>
            <Route path="/supplier" element={<Supply />}/>
            <Route path="/sales" element={<Sales />}/>
            <Route path="/finance" element={<Invoices />}/>
            <Route path="/reports" element={<Reports />}/>
            <Route path="/about" element={<About />}/>
        </Route>
    </Routes>
    </>
    )
}