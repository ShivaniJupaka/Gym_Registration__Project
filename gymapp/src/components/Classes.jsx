import React from 'react'
import './classes.css'
import { useState,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Classes() {

  const navigate=useNavigate()

  const [loginStatus, setLoginStatus] = useState(false)
    useEffect(() => {
        const login = sessionStorage.getItem('login');
        setLoginStatus(login)
    }, [])

    useEffect(() => {
        console.log(loginStatus)
    }, [loginStatus])

    const handleJoin=()=>{
      if(loginStatus){
        navigate('/membership')
      }
      else{
        navigate('/login')
      }
    }



  return (
    <div className='classes'>
      <h1 className='class-head'>Classes we Provide ⬇️ </h1>
      <div className='classes-types'>
        <div className='type-container1'>
          <div className='type'>
          <h3>Strength Training</h3>
          <img src="/assets/strength.jpg" alt="" />
          <button className='join-btn' onClick={handleJoin}>Join now</button>
        </div>
        <p>
        Strength training, also known as resistance training, is a crucial component of any fitness routine aimed at improving overall health and achieving fitness goals. Whether you're looking to build muscle mass, increase strength, or simply tone your body, incorporating strength training into your workout regimen can yield numerous benefits. <br />
        <span>Trainer : Name A</span>
        </p></div>


        <div className='type-container1'>
        <p>Zumba is a dynamic and exhilarating dance fitness program that combines high-energy Latin and international music with unique choreography to create an effective and enjoyable workout. Inspired by Latin dance styles such as salsa, merengue, cumbia, and reggaeton, Zumba classes feature easy-to-follow dance moves that make exercise feel like a party.
            <br /> <span>Trainer:Name B</span>
          </p>
          <div className='type'>
          <h3>Zumba</h3>
          <img src="/assets/zumba.jpg" alt="" />
          <button className='join-btn' onClick={handleJoin}>Join now</button>
        </div></div>


        <div className='type-container1'>
          <div className='type'>
          <h3>Functional Training</h3>
          <img src="/assets/functional.jpg" alt="" />
          <button className='join-btn' onClick={handleJoin}>Join now</button>
        </div>
        <p>Functional training has gained popularity in recent years as a dynamic and effective approach to fitness that focuses on improving movement patterns and overall functional strength. Unlike traditional gym workouts that isolate muscle groups, functional training emphasizes movements that mimic everyday activities, helping you perform daily tasks more efficiently and reducing the risk of injury.
            <br /><span>Trainer:Name C</span>
          </p>
        </div>


        <div className='type-container1'>
        <p>Yoga is an ancient practice that has been around for thousands of years, originating in India and encompassing a variety of physical, mental, and spiritual disciplines. Today, yoga has become increasingly popular worldwide as a holistic approach to improving overall health and well-being.
            <br /><span>Trainer: Name D</span>
          </p>
          <div className='type'>
          <h3>Yoga</h3>
          <img src="/assets/yoga.avif" alt="" />
          <button className='join-btn' onClick={handleJoin}>Join now</button>
        </div>
        </div>
      </div>
      <footer id='footer2'>
          <p>&copy; 2024 My Gym. All rights reserved.</p>
        </footer>
    </div>
  )
}
