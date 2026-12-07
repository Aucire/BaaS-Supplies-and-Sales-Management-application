import { useState } from "react"
import { Login } from "./Login"
import { Register } from "./Register"
import { ForgotPassword } from "./ForgotPassword"


export const HomePage = () => {
    const [toggleCard, setToggleCard] = useState(false)
    const [mode, setMode] = useState("login")

    return (
    <>
        <h1>SUPPLYHUB MANAGEMENT SYSTEM</h1>
        <p>
            Unlike basic inventory systems, SupplyHub combines inventory tracking, procurement workflows, supplier management, and sales operations.
            We empower businesses with better inventory visibility, coordinated purchasing, organized sales processes, and smarter operational decisions.
        </p>
        <div>
            <button onClick={() => setToggleCard(!toggleCard)}>{toggleCard?"Close":"Get Started"}</button>
            {toggleCard && 
                <div className="authCard">
                    <span>
                        <button onClick={()=> setMode("login")}>Sign In</button> | <button  onClick={()=> setMode("register")}>Sign Up</button>
                    </span>
                    {mode === 'login' && (
                        <>
                            <Login />
                            <button onClick={()=> setMode("forgotPassword")}>Forgot password?</button>
                        </>)}
                    {mode === "forgotPassword" && <ForgotPassword onDone={() => setMode("login")}/>}
                    {mode === 'register' && <Register />}
                </div>
            }
        </div>
    </>
    )
}