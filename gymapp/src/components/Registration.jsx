import React, { useEffect, useState } from 'react'
import './registration.css'
import { useNavigate } from 'react-router-dom';



export default function Registration() {
    const [correctPassword, setCorrectPassword] = useState(false);
    const [userDetails, setUserDetails] = useState()
    const [sign, setsign] = useState()
    const navigate = useNavigate();

    useEffect(() => {
        const signupDetails = JSON.parse(localStorage.getItem('signupDetails'))
        setsign(signupDetails);
    }, [])

    useEffect(() => {
        console.log(sign)
    }, [sign])

    useEffect(()=>{
        console.log(userDetails)
    },[userDetails])


    const handleSubmit = (event) => {
        event.preventDefault();

        const formData = new FormData(event.target);
        const data = Object.fromEntries(formData.entries());
        console.log(data)

        let password = data.password
        let confirmPassword = data.confirmPassword
        const newDetails = data;
        console.log(newDetails);
        setUserDetails(newDetails);
        console.log(userDetails);

        if (password === confirmPassword) {
            if (newDetails.email === sign.email) {
                if (newDetails.password === sign.password) {
                    setCorrectPassword(false);
                    alert('Details Saved');
                    console.log(userDetails);
                    localStorage.setItem('userDetails', JSON.stringify(newDetails));
                    localStorage.setItem('register',true);
                    navigate('/')
                    event.target.reset();
                }
                else{
                    alert('incorrect password')
                }
            }
            else{
                alert('incorrect email')
            }
        }
        else {
            setCorrectPassword(true)
        }
    }

    const handlePayment = () => {
        if(userDetails){
            navigate('/payment')
        }
    }


    return (
        <div className='registration'>
            <h1 className='membership-heading'>Register here ⬇️ </h1>
            <form action="" className='regis-form' onSubmit={handleSubmit}>
                <label htmlFor="name" className='required'>Name:</label>
                <input type="text" id='name' name='name' required />

                <label htmlFor="email" className='required'>Email:</label>
                <input type="email" id='email' name='email' required />

                <div><label htmlFor="password" className='required '>Password:</label>
                    <input type="password" id='password' name='password' min={8} required /></div>

                <label htmlFor="confirm-password" className={`required ${correctPassword ? 'nonCorrect' : ''}`}>Confirm Password:</label>
                <input type="password" id='confirm-password' min={8} name='confirmPassword' required />

                <label htmlFor="fitness">Fitness goals:</label>
                <input type="text" id='fitness' name='fitness' />

                <label htmlFor="history">Health history:</label>
                <input type="text" id='history' name='history' />

                <label htmlFor="emergency">Emergency contact:</label>
                <input type="text" id='emergency' name='contact' min={10} max={10} />

                <div className='checkbox-container'>
                    <input type="checkbox" id='checkbox1' name='terms' required />
                    <label htmlFor="checkbox1" className='required'>I agree to the terms of serivce</label></div>

                <div className='checkbox-container'>
                    <input type="checkbox" id='checkbox2' name='conditions' required />
                    <label htmlFor="checkbox2" className='required'>I agree to the Membership Policies</label></div>

                <div className='checkbox-button'>
                    <button className='regis-btn'>Save details</button>
                    <button className='regis-btn' onClick={handlePayment}>Proceed to payment</button>
                </div>
            </form>
        </div>
    )
}
