import React, { useEffect, useState } from 'react'
import './payment.css'

export default function Payment() {
  const [paymentDetails,setPaymentDetails]=useState()
  const [date,setDate]=useState()
  const [time,setTime]=useState()
  const [paymentHistory,setPaymentHistory]=useState()

  useEffect(()=>{
    const details=JSON.parse(sessionStorage.getItem('details'))
    console.log('details',details)
    setPaymentDetails(details);

    const date=new Date();
    setDate(date);

    if(date.getHours()>12){
      setTime('PM')
    }
    else if(date.getHours()===0){
      setTime('AM')
    }
    else{
      setTime('AM')
    }
  },[])

  useEffect(()=>{
    console.log(paymentHistory)
  },[paymentHistory])
  
   const handleSubmit=(event)=>{
    event.preventDefault();

    const formData=new FormData(event.target);
    console.log(formData);
    const data=Object.fromEntries(formData.entries());

    if(data.card.length===12 && data.cvv.length===3){
        alert('Payment is succesful')
        setPaymentHistory(paymentDetails);
        localStorage.setItem('paymentDetails',JSON.stringify(paymentDetails));
        localStorage.setItem('date',JSON.stringify(date))
        // event.target.reset();
    }
   }


  return (
    <div className='Payment' >        
        <h1 className='membership-head'>Payment</h1>


        {paymentDetails ? <div className='aoumtDiv'>
        <h5 className='amount'>Amount: 💰 {paymentDetails ? paymentDetails.amount:''}</h5>
        <h5 >Valid:{paymentDetails ? paymentDetails.month:''} months</h5>
        </div>:''}

        {date && <p>{date.getDate()}-{date.getMonth()+1}-{date.getFullYear()}</p>}
        {date && <p>{date.getHours()}-{date.getMinutes()}-{date.getSeconds()} -{time} </p>}


        <form action="" className='regis-form' onSubmit={handleSubmit}>
        <label htmlFor="card" className='required'>Card Number:</label>
            <input type="number" minLength={12} id='card' name='card'  required/>

            <label htmlFor="expire" className='required'>Expiration Date:</label>
            <input type="text" id='expire' name='expire'  required placeholder='MM/YYYY'/>

            <label htmlFor="cvv" className='required'>CVV:</label>
            <input type="number" id='cvv' name='cvv'  required/>

            <button className='regis-btn'>Pay Now</button>
            
        </form>
    </div>
  )
}
