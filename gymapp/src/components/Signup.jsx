import React, { useState } from 'react'
import './signup.css'
import { useNavigate } from 'react-router-dom';

export default function Signup() {
    const [password,setpassword]=useState(true);

    const navigate=useNavigate();

    const handleSignup=(event)=>{
        event.preventDefault();
        
        const formData=new FormData(event.target)
        const data=Object.fromEntries(formData.entries())
        console.log(data);

        if(data.password===data.confirmPassword){
            setpassword(true);
            const newDetails=data;
            localStorage.setItem('signupDetails',JSON.stringify(newDetails))
            navigate('/');
        }
        else{
           setpassword(false)
        }
    }
  return (
    <div className='signup'>
        <form action="" onSubmit={handleSignup}>
            <h1>Sign up</h1>
            <input  type='email' name='email' placeholder='Enter email' required></input>
            <input  type='password' name='password' placeholder='Password' required></input>
            <label htmlFor="confirmPassword" className={!password ? 'incorrect  display2':'display1'}></label>
            <input  type='password'  name='confirmPassword' placeholder='Confirm-password' required id='confirmPassword'></input>
            <button>Signup</button>
        </form>
    </div>
  )
}
