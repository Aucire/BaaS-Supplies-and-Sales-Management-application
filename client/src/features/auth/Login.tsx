import { useState } from 'react'
import { login } from '../../api/auth'
import { getErrorMessage } from '../../utils/ApiErrorMessage'


export const Login = ({ onSuccess }: any) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async(e:React.SyntheticEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")
    const body = {
      username : username.trim().toLowerCase(),
      password : password
    }

    try{
      const {data} = await login(body)
      localStorage.setItem("token", data.access_token)
      onSuccess?.(data)
    }
    catch(err){ setError(getErrorMessage(err));}
    finally{ setLoading(false);}    
  }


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