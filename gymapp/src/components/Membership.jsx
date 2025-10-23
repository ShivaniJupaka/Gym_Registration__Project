import React, { useEffect, useState } from 'react';
import './membership.css';
import { useNavigate } from 'react-router-dom';

export default function Membership() {
    const [registerDetails,setRegisterDetails]=useState(false);
    const navigate = useNavigate();

    useEffect(()=>{
        const registration=localStorage.getItem('register')
        setRegisterDetails(registration)
    },[])

    useEffect(()=>{
        console.log(registerDetails);
    },[registerDetails])

    const handlePayment = (paymentDetails) => {
        if(registerDetails){
            sessionStorage.setItem('details', JSON.stringify(paymentDetails));
        navigate('/payment');
        }
        else{
            navigate('/registration')
        }
    };

    const handleRegister = () => {
        navigate('/registration');
    };

    // Define an array of membership plans
    const membershipPlans = [
        {
            name: 'Basic Plan',
            price: 2000,
            total: 6000,
            duration: 3,
            benefits: ['Access to gym equipment', 'Group fitness classes']
        },
        {
            name: 'Standard Plan',
            price: 1500,
            total: 9000,
            duration: 6,
            benefits: ['Access to gym equipment', 'Group fitness classes', 'One personal training session/month']
        },
        {
            name: 'Premium Plan',
            price: 1000,
            total: 12000,
            duration: 12,
            benefits: ['Access to gym equipment', 'Group fitness classes', 'Unlimited personal training sessions', 'Access to sauna and steam room']
        },
        {
            name:'Ultra Plan',
            price:1250,
            total:15000,
            duration:12,
            benefits: ['Access to gym equipment', 'Group fitness classes', 'Unlimited personal training sessions', 'Access to sauna and steam room','Access to Zumba','Personal Yoga training']
        }
    ];

    return (
        <section id="membership-plans">
            <h2 className='membership-heading'>Detailed Listing of Membership Plans</h2>
            <div className='plans'>
                {membershipPlans.map((plan, index) => (
                    <div key={index} className="membership-plan">
                        <h3>{plan.name}</h3>
                        <p><strong>Pricing:</strong> 💰{plan.price}/month</p>
                        <p><strong>Total:</strong> 💰{plan.total}</p>
                        <p><strong>Duration:</strong> {plan.duration} months</p>
                        <p><strong>Benefits:</strong></p>
                        <ul>
                            {plan.benefits.map((benefit, idx) => (
                                <li key={idx}>{benefit}</li>
                            ))}
                        </ul>
                        <button className='proceed' onClick={() => handlePayment({ name:plan.name,amount: plan.total, month: plan.duration })}>Proceed</button>
                    </div>
                ))}
            </div>

            <div className='offer-membership'>
                <div className="promotion" id='exclusiveId'>
                    <h2 className="exclusive">Exclusive offer </h2>
                    <h2>Join Our Gym Today!</h2>
                    <p>Sign up now and get your first month free!</p>
                    <p className='today'>Pay 💰11000 for 12 months <br />offer  is valid till 11:59 PM today</p>

                </div>
                <div className='register'>
                    <h3>Avail this now by clicking here👉</h3>
                    <button className='checkOut' onClick={handleRegister}>Register now</button>
                </div>
            </div>

            <footer id='foot1'>
                <p>&copy; 2024 My Gym. All rights reserved.</p>
            </footer>
        </section>
    );
}
