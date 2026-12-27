import { useState } from 'react'
import { getErrorMessage } from '../../utils/ApiErrorMessage'
import { useAuthStore } from '../../store/useStore'
import { useNavigate, Navigate } from 'react-router-dom'


export const Login = () => {
  const login = useAuthStore((s) => s.login)
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async(e:React.SyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    const body = {
      username : username.trim(),
      password : password
    }

    try{
      await login(body)
      navigate("/dashboard", { replace: true });
    }
    catch(err){ setError(getErrorMessage(err));}
    finally{ setLoading(false);}    
  }

  if (user) return <Navigate to="/dashboard" replace />;
  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name='username' placeholder='Enter your username' value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" required />
        <input type="password" name='password' placeholder='Enter your password' value={password} onChange={e => setPassword(e.target.value)} autoComplete="current-password" required />
        {error &&  <p role="alert">{error}</p>}
        <button type='submit' disabled={loading}>
          {loading? "Signing In": "Sign In"}
        </button>
      </form>
    </>
  )
}