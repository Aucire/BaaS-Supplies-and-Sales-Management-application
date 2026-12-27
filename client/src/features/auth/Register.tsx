import { useState } from 'react'
import { getErrorMessage } from '../../utils/ApiErrorMessage'
import { useAuthStore } from '../../store/useStore';
import { useNavigate } from 'react-router-dom';
import type { ChangeEvent, FormEvent } from 'react'

const EmptyForm = {
    fullName:"",
    username:"",
    email:"",
    password:"",
    confirmPassword:""
}

type RegisterProps = {onCreated?: (user: { id: number; username: string }) => void};

export const Register = ({onCreated} : RegisterProps) => {
  const register = useAuthStore((s) => s.register)
  const navigate = useNavigate()

  const [formData, setformData] = useState(EmptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleFormChange = (e: ChangeEvent<HTMLInputElement>) => setformData({...formData, [e.target.name]: e.target.value })


  const handleSubmit = async(e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true)
    try{
      const { data } = await register({
        full_name:formData.fullName,
        username: formData.username,
        email: formData.email,
        password: formData.password
      })
      onCreated?.(data)
      navigate("/login", { replace: true });
    }
    catch(err) { setError(getErrorMessage(err)); }
    finally{ setLoading(false); }
  }


  return (
    <>
      <form onSubmit={handleSubmit}>
        <input name="fullName" type="text"  value={formData.fullName} placeholder='Enter your full name' onChange={handleFormChange} required/>
        <input name='username' type='text' value={formData.username} placeholder='Enter your username' onChange={handleFormChange} required/>
        <input name="email" type="email" value={formData.email} placeholder='Enter your email' onChange={handleFormChange} required/>
        <input name='password' type="password" value={formData.password} placeholder='Enter password' onChange={handleFormChange} required/>
        <input name='confirmPassword' type="password" value={formData.confirmPassword} placeholder='Confirm password' onChange={handleFormChange} required maxLength={72} minLength={8}/>

        {error && <p role="alert">{error}</p>}

        <button type='submit' disabled={loading}>
          {loading? "Loading...": "Sign Up"}
        </button>
      </form>
    </>
  )
}
