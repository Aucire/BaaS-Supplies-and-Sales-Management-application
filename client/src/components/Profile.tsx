import { useNavigate } from "react-router-dom"

export const Profile = () => {
    const navigate = useNavigate()

    const signOutFn = () => {
        
        navigate("/homepage")
    }

    return (
    <>
        <section>
            <div>
                <img src="" alt="Profile Picture" height={100} width={100}/>
            </div>
            <div>
                <h1>name</h1>
                <h2>email</h2>
                <button onClick={signOutFn}>Sign Out</button>                
            </div>
        </section>
    </>
    )
}