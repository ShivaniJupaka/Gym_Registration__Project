import React, { useEffect, useState } from 'react'
import './login.css';
import { Link, useNavigate } from 'react-router-dom';

function getData(){
    const userData=JSON.parse(localStorage.getItem('signupDetails'))
    if(userData){
        return userData;
    }
    else{
        alert('Sign up not done')
        return ''
    }
}

export default function Login() {
  const [userData,setUserData]=useState(getData())
  const [email,setEmail]=useState(true);
  const [password,setPassword]=useState(true);
  const navigate=useNavigate()

  useEffect(()=>{
    console.log(userData);
  },[userData])
  

  const handleSubmit=(event)=>{
    event.preventDefault();

    const formData=new FormData(event.target)
    const data=Object.fromEntries(formData.entries())
    console.log(data);

    const newData=data;
    console.log(userData);

    if(newData.email===userData.email){
      setEmail(true);
      if(newData.password===userData.password){
        console.log('login successful')
        setPassword(true)
        sessionStorage.setItem('login',true)
        navigate('/')
      }
      else{
        setPassword(false)
      }
    }
    else{
      setEmail(false)
    }

  }

  return (
    <div className='login'>
      <form action="" onSubmit={handleSubmit}>
        <h1>Login</h1>
        <label htmlFor="email" className={!email ? 'email':''}></label>
        <input type="email" name='email' id='' placeholder='Enter email ' />
        <label htmlFor="password" className={!password ? 'password':''}></label>
        <input type="password" name='password' id='password' placeholder='Enter password'/>
        <button>Login</button>
        <Link to="/signup">Create an account?</Link>
      </form>
    </div>
  )
}
