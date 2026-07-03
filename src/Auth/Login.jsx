import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


const Login = () => {
  let navigate = useNavigate()
  let[email,setEmail]=useState("")
  let[password,setPassword]=useState("")

  let handelSubmit=async (e)=>{
    e.preventDefault();

    let res= await axios.get("http://localhost:3000/register")
    console.log(res)
    let user=res.data.find((item)=> item.email===email && item.password===password)

    if(user){
      localStorage.setItem("user", JSON.stringify(user))
      toast.success('Login Successfull')
      setTimeout(()=>{
        navigate('/')
      }, 1200)
    }else{
      toast.error('Invalid Email or Password')
    }
  }
  return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={handelSubmit}>
        <div className="input-group">
        <label htmlFor="email">Email:</label>
        <input type="email" id='email' name='email'  placeholder='Yourname@gmail.com' onChange={(e) => setEmail(e.target.value)}/><br/><br />
        </div>
        <div className="input-group">
        <label htmlFor="password">Password:</label>
        <input type="password" id='password' name='password'  placeholder='***********' onChange={(e) => setPassword(e.target.value)}/><br/><br />
        </div>
        <button type="submit">Login</button>

        <p className="auth-switch">
          Dont have an account? <Link to='/register'>Register</Link>
        </p>
      </form>
    </section>
  )
}

export default Login
