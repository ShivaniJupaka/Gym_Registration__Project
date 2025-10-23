import React, { useState, useEffect } from 'react';
import './schedule.css';
// import 'react-calendar/dist/Calendar.css';
import { useNavigate } from 'react-router-dom';

export default function Schedule() {
  const [defaultSlots,setDefaultSlots]=useState(20)
  const [slots,setSlots]=useState(
    [
      {
      "day": 'Monday',
      "slot": [
        { time: '7:00 AM - 8:00 AM', classType: 'Cardio Blast', instructor: 'Instructor A', slotsAvailable: defaultSlots },
        { time: '9:00 AM - 10:00 AM', classType: 'Strength Training', instructor: 'Instructor B', slotsAvailable: 20 },
        { time: '5:00 PM - 6:00 PM', classType: 'Yoga ', instructor: 'Instructor C', slotsAvailable: defaultSlots },
        { time: '6:00 pM - 7:00 pM', classType: 'HIIT', instructor: 'Instructor D', slotsAvailable: 17 },
        { time: '8:00 pM - 9:00 pM', classType: 'Pilates', instructor: 'Instructor E', slotsAvailable: 24 },
      ]
    },
    {
      "day": 'Tuesday',
      "slot": [
        { time: '7:00 AM - 8:00 AM', classType: 'Cardio Blast', instructor: 'Instructor A', slotsAvailable: 20 },
        { time: '9:00 AM - 10:00 AM', classType: 'Strength Training', instructor: 'Instructor B', slotsAvailable: 20 },
        { time: '5:00 PM - 6:00 PM', classType: 'CrossFit', instructor: 'Instructor D', slotsAvailable: 10 },
        { time: '6:00 pM - 7:00 pM', classType: 'Bootcamp', instructor: 'Instructor C', slotsAvailable: 17 },
      ]
    },
    {
      "day": 'Wednesday',
      "slot": [
        { time: '7:00 AM - 8:00 AM', classType: 'Cardio Blast', instructor: 'Instructor A', slotsAvailable: 20 },
        { time: '9:00 AM - 10:00 AM', classType: 'Strength Training', instructor: 'Instructor B', slotsAvailable: 20 },
        { time: '5:00 PM - 6:00 PM', classType: 'Circuit Training', instructor: 'Instructor C', slotsAvailable: 10 },
        { time: '6:00 pM - 7:00 pM', classType: 'Barre', instructor: 'Instructor D', slotsAvailable: 17 },
      ]
    },
    ]
  )
  const navigate=useNavigate()
  const [loginStatus, setLoginStatus] = useState(false)


    useEffect(() => {
        const login = sessionStorage.getItem('login');
        setLoginStatus(login)
    }, [])

    useEffect(() => {
        console.log(loginStatus)
    }, [loginStatus])

  const handleSlot = (e) => {
    if(loginStatus){
      const newValue=e.slotsAvailable-1
    const updatedSlots = slots.map(day => {
      if (day.slot.find(slot => slot.time === e.time)) {
        return {
          ...day,
          slot: day.slot.map(slot => {
            if (slot.time === e.time) {
              return {
                ...slot,
                slotsAvailable: newValue
              };
            }
            return slot;
          })
        };
      }
      return day;
    });
    setSlots(updatedSlots);
    window.confirm('Click to confirm your slot');
    localStorage.setItem('booking',JSON.stringify(e))
    }
    else{
      // navigate('/registration')
    }
  };
  
  return (
    <div className='schedule'>
        <h1 className='membership-head' style={{textAlign:'center'}}>Personal Training Session  ➡️    <span className='members'>Only for members</span></h1>
      <div className='slots'>
        {slots.map(day=>{
          return <div key={day.day} className='slots-day'>
            <h3 className='day'>{day.day}</h3>
            <ul className='slots-ul'>
              {day.slot.map(e=>{
                return <li key={e.time} className='slots-li'>
                  <p>{e.time}</p>
                  <p>Type:{e.classType}</p>
                  <p>Insturctor:{e.instructor}</p>
                  <button className='checkout-btn' onClick={()=>handleSlot(e)}>Slots-{e.slotsAvailable}</button>
                </li>
              })}
            </ul>
          </div>
        })}
        </div>
        <footer id='footer2'>
          <p>&copy; 2024 My Gym. All rights reserved.</p>
        </footer>
      </div>
      );
}
