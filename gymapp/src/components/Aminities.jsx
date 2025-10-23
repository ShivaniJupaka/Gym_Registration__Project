import React from 'react'
import './Aminities.css'

export default function Aminities() {
  return (
    <div className='aminities'>
      <h1 className='membership-head' style={{ textAlign: 'center' }}>Aminities and Facilities</h1>
      <div className='MainContainer'>
        <div className='imgContainer'>
          <h3 className='heading'>Explore Our Cutting-Edge Gym Equipment</h3>
          <p>At our fitness center, we offer state-of-the-art gym equipment designed to elevate your workout experience. From advanced cardio machines to top-of-the-line strength training equipment, our facility is equipped to help you achieve your fitness goals effectively. With our diverse selection of equipment and expert guidance, you'll find everything you need to push your limits and reach new heights of strength and endurance.</p>
          <img src="/assets/lat.jpg" alt="" />
          <img src="/assets/leg.jpg" alt="" />
          <img src="/assets/benchPress.jpg" alt="" />
          <img src="/assets/basic.jpg" alt="" />
          <img src="/assets/squats.jpg" alt="" />
          <img src="/assets/threadMill.jpg" alt="" />
          <img src="/assets/bands.jpg" alt="" />
          <img src="/assets/strength.jpg" alt="" />
        </div>

        <div className='imgContainer'>
          <h3 className='heading'>Our Commitment to Gym Cleanliness</h3>
          <p>At [Gym Name], we prioritize cleanliness to ensure a safe and hygienic environment for all our members. Our dedicated staff rigorously maintain cleanliness standards throughout the facility, from equipment to common areas. With regular disinfection protocols and thorough cleaning routines, we strive to provide a clean and comfortable space where you can focus on your fitness goals with peace of mind. Join us and experience the difference of a meticulously clean gym environment.</p>

          <img src="/assets/clean1.jfif" alt="" />
          <img src="/assets/clean2.jfif" alt="" />
          <img src="/assets/clean3.avif" alt="" />
        </div>

        <div className='imgContainer'>
          <h3 className='heading'>Unlock Your Fitness Potential with Our Expert Personal Trainers!</h3>
          <p>At our gym, we understand that reaching your fitness goals can sometimes feel like a daunting task. That's why we provide top-notch personal training services designed to tailor workouts specifically to your needs. With our experienced and certified personal trainers by your side, you'll receive personalized guidance, motivation, and expertise to maximize your results and unlock your full fitness potential. Whether you're a beginner looking to kickstart your fitness journey or an experienced athlete aiming for peak performance, our dedicated trainers are here to support and empower you every step of the way. Experience the difference with our personalized approach to fitness and embark on a journey towards a healthier, stronger you!</p>
          <img src="/assets/trainer1.jpg" alt="" />
          <img src="/assets/trainer2.jpg" alt="" />
          <img src="/assets/trainer3.jpg" alt="" />
          <img src="/assets/trainer4.jpg" alt="" />
        </div>
        <div className='imgContainer'>
          <h3 className='heading'>Relax and Rejuvenate: Experience the Benefits of Gym Steam Bath</h3>
          <p>Indulge in the ultimate relaxation experience with our gym steam bath facilities. Let the soothing steam envelop your body, melting away tension and stress, while promoting detoxification and improving circulation. Whether you're looking to unwind after a strenuous workout or simply seeking a tranquil escape from the hustle and bustle of daily life, our steam bath offers a sanctuary of wellness where you can rejuvenate your mind, body, and spirit. Experience the revitalizing benefits of steam therapy and embark on a journey to enhanced well-being at our gym.</p>

          <img src="/assets/staem1.jpg" alt="" />
          <img src="/assets/steam.webp" alt="" />
        </div>

        <div className='imgContainer'>
          <h3 className='heading'>Fuel Your Workout with Our Premium Gym Energy Products</h3>
          <p>Elevate your fitness journey with our range of high-quality energy products tailored to meet the demands of your workouts.
            From protein-packed snacks to performance-enhancing drinks, we offer a variety of options designed to replenish your energy levels and maximize your gains.</p>

            <img src="/assets/protein1.jpg" alt="" />
            <img src="/assets/protein2.jpg" alt="" />
            <img src="/assets/protein3.jpg" alt="" />
        </div>

        <div className='imgContainer'>
          <p>At GymX, we strive to provide you with more than just a place to work out. Our state-of-the-art facilities are designed to elevate your fitness journey and inspire you to reach new heights. From cutting-edge equipment to expert trainers and a welcoming community atmosphere, we have everything you need to achieve your fitness goals. Join us today and experience the difference at GymX. Your journey to a healthier, stronger you starts here.</p>
        </div>
      </div>
      <footer id='foot1'>
        <p>&copy; 2024 My Gym. All rights reserved.</p>
      </footer>
    </div>
  )
}
