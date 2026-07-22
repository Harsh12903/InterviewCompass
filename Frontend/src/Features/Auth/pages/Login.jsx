import React, { useState } from 'react'
import '../../Auth/auth.style.scss'
import '../../../styles/button.scss'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
const Login = () => {
    const {loading,handleLogin}=useAuth();
    const [email,setemail]=useState("")
    const [password,setpassword]=useState("")
    const navigate=useNavigate();
    const handleSubmit=async(e)=>{
        e.preventDefault()
        await handleLogin({email,password})
        navigate('/')
    }
    if(loading)
        return( <main>Loading....</main>)

  return (
    <main>
        <div className="form-container">
            <h1>Login</h1>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input onChange={(e)=>setemail(e.target.value)} type="text" id='email' name='email' placeholder='Enter your email' />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input onChange={(e)=>setpassword(e.target.value)} type="text" id='password' name='password' placeholder='Enter your password' />
                </div>
                <button className='button primary-button'>Login</button>
            </form>
            <p>Dosen't have an account? <Link to='/register'>Register</Link></p>
        </div>
    </main>
  )
}

export default Login
