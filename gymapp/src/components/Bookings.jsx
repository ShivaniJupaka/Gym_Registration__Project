import React, { useEffect, useState } from 'react';
import './bookings.css';

export default function Bookings() {
    const [booking, setBooking] = useState();

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('booking'));
        setBooking(data);
    }, []);

    useEffect(() => {
        console.log(booking);
    }, [booking]);

    return (
        <div className='booking'>
            {booking && (
                <div className='booked'>
                    <h2>Booking Details</h2>
                    <p>Class Type: {booking.classType}</p>
                    <p>Instructor: {booking.instructor}</p>
                    <p>Time: {booking.time}</p>
                    <button className='checkout-btn'>Cancel</button>
                    {/* <p>Day: {booking.day}</p> */}
                    {/* Add more details as needed */}
                </div>
            )}
        </div>
    );
}
