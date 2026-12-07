import { useState } from "react"
import { resetPassword, verifyResetEmail } from "../../api/auth"
import { getErrorMessage } from "../../utils/ApiErrorMessage"

const edit = (str: string) => str.trim().toLowerCase()
type props = { onDone: () => void }

export const ForgotPassword = ({ onDone }: props) => {
  const [email, setEmail] = useState("")
  const [codeSent, setcodeSent] = useState("")
  const [password, setPassord] = useState("")
  const [confirmPassword, setConfirmPassord] = useState("")
  const [showEmailInput, setshowEmailInput] = useState(true)
  const [showResetInput, setResetInput] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [info, setInfo] = useState("")

  
  const verifyEmail = async(e: React.SyntheticEvent) =>{
    e.preventDefault()
    setLoading(true)
    setError("")
    const body= {email: edit(email)}
    try{
      await verifyResetEmail(body)
      setInfo(`If an account exists for that email, we've sent a verification code. Confirm it below` )
      setResetInput(true)
      setshowEmailInput(false)
    }
    catch(err: any){ setError(getErrorMessage(err)) }
    finally{setLoading(false)}
  }


  const verifySentCode = async(e: React.SyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    if (password !== confirmPassword){  
      setError("Passwords don't match...!")
      return
    }
    const body = { code: codeSent, email: edit(email), password: password}
    try{
      await resetPassword(body)
      onDone()
    }
    catch(err: any){ setError(getErrorMessage(err)) }
    finally{ setLoading(false) }
  }

  return (
    <>
      {showEmailInput && (
        <form onSubmit={verifyEmail}>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter recovery email" required />
          {error && <p role="alert">{error}</p>}
          <button type="submit" disabled={loading}>{!loading?'Send verification code':'Sending verification code'}</button>
        </form>
      )}

      {showResetInput && (
        <form onSubmit={verifySentCode}>
          {info && <p>{info}</p>}
          <input type="text" value={codeSent} onChange={(e) => setcodeSent(e.target.value)} placeholder="Enter code sent to email" required />
          <input type="password" value={password} onChange={(e) => setPassord(e.target.value)} placeholder="Enter pasword" required minLength={8} maxLength={72} />
          <input type="password" value={confirmPassword} onChange={(e) => setConfirmPassord(e.target.value)} placeholder="Confirm password" required minLength={8} maxLength={72} />
          {error && <p role='alert'>{error}</p>}
          <button type="submit" disabled={loading}>{!loading?'Reset Password':'Reseting Password'}</button>
        </form>
      )}
    </>
  )
}