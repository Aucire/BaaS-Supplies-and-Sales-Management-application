import { useNavigate } from "react-router-dom"

export const Logo = () => {
    const navigate = useNavigate()
    const clickLogo = () => navigate("/dashboard")

    return ( 
    <button onClick={clickLogo}>
        <img src="" alt="Logo Image" height={50} width={50} />
    </button>
    )  
}