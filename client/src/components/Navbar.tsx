import { Link } from "react-router-dom"

export const Navbar = () => {
    return (
    <>
        <Link to={"/"}>Home</Link>
        <Link to={"/dashboard"}>Dashboard</Link>
        <Link to={"/inventory"}>Inventory</Link>
        <Link to={"/supplier"}>Supplier</Link>
        <Link to={"/sales"}>Sales</Link>
        <Link to={"/finance"}>Finance</Link>
        <Link to={"/reports"}>Reports</Link>
        <Link to={"/about"}>About</Link>
    </>
    )
}
