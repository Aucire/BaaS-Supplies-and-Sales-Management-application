import { useState } from 'react'
import { register } from '../../api/auth'
import { getErrorMessage } from '../../utils/ApiErrorMessage'

const EmptyForm = {
    fullName:"",
    username: "",
    email:"",
    password:"",
    confirmPassword:""
}

type RegisterProps = {onCreated?: (user: { id: number; username: string }) => void};

export const Register = ({onCreated} : RegisterProps) => {

  const [formData, setformData] = useState(EmptyForm)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const handleFormChange = (e: any) => setformData({...formData, [e.target.name]: e.target.value })


  const handleSubmit = async(e: any) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const body = {
      full_name:formData.fullName,
      username: formData.username,
      email: formData.email,
      password: formData.password
    }

    try{
      const { data } = await register(body)
      setSuccess(`Account for ${data.username} created successfully`)
      setformData(EmptyForm)
      onCreated?.(data)

    }
    catch(err) { setError(getErrorMessage(err)); }
    finally{ setLoading(false); }
  }


  return (
    <>
      <form action="submit" onSubmit={handleSubmit}>
        <input name="fullName" type="text"  value={formData.fullName} placeholder='Enter your full name' onChange={handleFormChange} required/>
        <input name='username' type='text' value={formData.username} placeholder='Enter your username' onChange={handleFormChange} required/>
        <input name="email" type="email" value={formData.email} placeholder='Enter your email' onChange={handleFormChange} required/>
        <input name='password' type="password" value={formData.password} placeholder='Enter password' onChange={handleFormChange} required/>
        <input name='confirmPassword' type="password" value={formData.confirmPassword} placeholder='Confirm password' onChange={handleFormChange} required maxLength={72} minLength={8}/>

        {error && <p role="alert">{error}</p>}
        {success && <p>{success}</p>}

        <button type='submit' disabled={loading}>
          {loading? "Loading...": "Sign Up"}
        </button>
      </form>
    </>
  )
}
