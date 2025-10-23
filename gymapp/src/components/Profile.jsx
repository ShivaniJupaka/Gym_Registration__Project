import React, { useEffect, useState,useRef } from 'react';
import './profile.css';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const [userData, setUserData] = useState();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fitness, setFitness] = useState('');
  const [history, setHistory] = useState('');
  const [contact, setContact] = useState('');
  const [enableEdit, setEnableEdit] = useState(false);
  const firstInputRef = useRef(null); 
  const [payment,setPayment]=useState()
  const [date,setDate]=useState()
  const [time,setTime]=useState()
  const navigate=useNavigate()


  useEffect(() => {
    const userDetails = JSON.parse(localStorage.getItem('userDetails'));
    if (userDetails) {
      setUserData(userDetails);
      setName(userDetails.name);
      setEmail(userDetails.email);
      setFitness(userDetails.fitness);
      setHistory(userDetails.history);
      setContact(userDetails.contact);
    }

    const paymentData=JSON.parse(localStorage.getItem('paymentDetails'))
    if(paymentData){
      setPayment(paymentData);
    }
    console.log(payment);

    const date=new Date()
    setDate(date)

    if(date.getHours()>12){
      setTime('PM')
    }
    else if(date.getHours()===0){
      setTime('AM')
    }
    else{
      setTime('AM')
    }
  }, []);

  const handleEnableEdit = () => {
    setEnableEdit(true);
  };

  const handleSaveChanges = () => {
    const updatedUserData = {
      ...userData,
      name,
      email,
      fitness,
      history,
      contact
    };
    localStorage.setItem('userDetails', JSON.stringify(updatedUserData));
    setEnableEdit(false); 
  };

  useEffect(() => {
    if (enableEdit) {
      firstInputRef.current.focus();
    }
  }, [enableEdit]);

  const handleMembership=()=>{
    navigate('/membership')
  }

  const handleCancel=()=>{
    setPayment('')
  }

  const handleClasses=()=>{
    navigate('/classes')
  }

  const handleSchedule=()=>{
    navigate('/schedule')
  }



  return (
    <div className='profile-container'>
    <div className='profile-div'>
      <div>{userData && (
        <div className='profile-data'>
          <h1 className='profile-head'>Membership Details</h1>
          {!enableEdit && (
            <button className='edit-btn' onClick={handleEnableEdit}>
              Edit
            </button>
          )}
          <p>
            <b>Name:</b>{' '}
            <input type='text' value={name} onChange={(e) => setName(e.target.value)} disabled={!enableEdit} ref={firstInputRef} 
            />
          </p>
          <p>
            <b>Email:</b>{' '}
            <input type='email' value={email} onChange={(e) => setEmail(e.target.value)} disabled={!enableEdit}
            />
          </p>
          <p>
            <b>Fitness Goal:</b>{' '}
            <input type='text' value={fitness} onChange={(e) => setFitness(e.target.value)} disabled={!enableEdit}
            />
          </p>
          <p>
            <b>Health history:</b>{' '}
            <input type='text' value={history} onChange={(e) => setHistory(e.target.value)} disabled={!enableEdit}
            />
          </p>
          <p>
            <b>Contact number:</b>{' '}
            <input type='text' value={contact} onChange={(e) => setContact(e.target.value)} disabled={!enableEdit}
            />
          </p>
          <p>
            <b>Membership plan: </b>{payment.name}
          </p>
          <p>
            <b>Membership Status: </b>{payment.amount?'Active':'Not-active'}
          </p>

          <p>
            <b>Payment history: </b>
            {date && <p>{date.getDate()}-{date.getMonth()+1}-{date.getFullYear()}</p>}
             {date && <p>{date.getHours()}-{date.getMinutes()}-{date.getSeconds()} -{time} </p>}
          </p>
          
          {enableEdit && (
            <button className='save-btn' onClick={handleSaveChanges}>
              Save Changes
            </button>
          )}

        </div>
      )}</div>
      <div className='account-div'>
        <h1 className='profile-head'>Account Settings</h1>
        <button className='change-btn' onClick={handleMembership}>Change Membership plan</button>
          <button className='change-btn' onClick={handleCancel}>Cancel Membership</button>
      </div>
      <div className='account-div'>
        <h1 className='profile-head'  >Booking and progress</h1>
        <button className='change-btn' onClick={handleClasses}>Book classes</button>
        <button className='change-btn' onClick={handleSchedule}>Schedule personal training</button>
        <button className='change-btn' >Track fitness progress</button>
      </div>
    </div>
    <footer className='footer-div'>
        <div className="footer-profile">
          <p>&copy; 2024 Gym Registration App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
