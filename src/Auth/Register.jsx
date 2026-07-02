import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Register = () => {
    let navigate = useNavigate()

  let [formdata,setFormdata]=useState({
    username: "",
    email: "",
    password: "",
    phNum: "",
    age: "",
    gender: ""
  })

  let handelChnage=(e)=>{
    setFormdata({...formdata,[e.target.name]:e.target.value})

  }
  let handelSubmit=async(e)=>{
    e.preventDefault();
    console.log(formdata)

    try{
      let exisiting=await axios.get("http://localhost:3000/register")
    if (exisiting.data.some((item)=> item.email===formdata.email)){
      toast.error('This Email is Already Registerd')
      return
    }
    

    axios.post("http://localhost:3000/register", formdata)
    toast.success('Account created --Please Login')
    setFormdata({
      username: "",
      email: "",
      password: "",
      phNum: "",
      age: "",
      gender: ""
    })
    setTimeout(()=>{
      navigate('/login')
    }, 1200)
    }catch{
      toast.error('Somthing Went Wrong')
    }
  }
  return (
    <section className="auth-page">
      <form className="auth-form" onSubmit={handelSubmit}>
        <div className="input-group">
        <label htmlFor="username">Username:</label>
        <input type="text" id='username' name='username'  placeholder='Your Name' onChange={handelChnage}/><br/>
        </div>
        <div className="input-group">
        <label htmlFor="email">Email:</label>
        <input type="email" id='email' name='email'  placeholder='Yourname@gmail.com' onChange={handelChnage}/><br/>
        </div>
        <div className="input-group">
        <label htmlFor="password">Password:</label>
        <input type="password" id='password' name='password'  placeholder='***********' onChange={handelChnage}/><br/>
        </div>
        <div className="input-group">
        <label htmlFor="phNum">Phone No:</label>
        <input type="tel" id='phNum' name='phNum'  placeholder='10 digit number' onChange={handelChnage}/><br/>
        </div>
        <div className="input-group">
        <label htmlFor="age">Age:</label>
        <input type="number" id='age' name='age'  placeholder='Your Age' onChange={handelChnage}/><br/>
        </div>
        <br/>
        <div className="input-select">
        <label htmlFor="gender">Gender:</label>
        <input type="radio" id='gender' name='gender' value='male' onChange={handelChnage}/>Male 
        <input type="radio" id='gender' name='gender' value='female' onChange={handelChnage}/>Female
        <input type="radio" id='gender' name='gender' value='other' onChange={handelChnage}/>Other
        </div>
        <button type="submit">Register</button>

        <p className="auth-switch">
          Already have an account? <Link to='/login'>Login</Link>
        </p>
      </form>
    </section>
  )
}

export default Register
