import React from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate=useNavigate()

  const handleSignup=()=>{
    navigate('/signup')
  }

  const handleRegister=()=>{
    navigate('/membership')
  }
  
  return (
    <div className='home'>
      <video className='main'src="/assets/video1.mp4" autoPlay loop muted></video>
      <h1 className='provide'>What we provide <span className='down-arrow'>⬇️</span></h1>

      <div className='container'>
        <div className='box'>
          <img className='bgImg' src="/assets/ep.jpg" alt="" />
          <h3>State-of-the-Art Equipment</h3>
          <p>Join invigorating group fitness classes guided by certified instructors, fostering motivation and accountability in a supportive community atmosphere. Experience dynamic workouts tailored to various fitness levels.</p>
        </div>

        <div className='box'>
          <img className='bgImg' src="/assets/zumba.jpg" alt="" />
          <h3>Group Fitness Classes</h3>
          <p>Group fitness classes offer a vibrant atmosphere where participants engage in energizing workouts led by expert instructors, fostering motivation and camaraderie. With diverse class options catering to different fitness levels and goals. </p>
        </div>

        <div className='box'>
          <img className='bgImg' src="/assets/trainer1.jpg" alt="" />
          <h3>Personal Training</h3>
          <p>Personal training provides individualized workout plans tailored to your specific goals and needs, offering personalized guidance and support to maximize results. With dedicated one-on-one attention from experienced trainers.</p>
        </div>
      </div>

      <div className='sample-membership'>
        <h1 className='membership-head'>Membership plans</h1>
        <table className='membership-table'>
          <tr className='tableRow'>
            <th>Plan</th>
            <th>Price</th>
            <th>Duration</th>
            <th>Benefits</th>
            <th>Select Plan</th>
          </tr>
          <tr className='tableRow'>
            <th>Basic</th>
            <th>💰6000</th>
            <th>3 months</th>
            <th>Access to gym equipment <br />Group fitness classes</th>
            <th><button className='checkout-btn' onClick={handleRegister}>Check out</button></th>
          </tr>
          <tr className='tableRow'>
            <th>Standard</th>
            <th>💰9000</th>
            <th>6 months</th>
            <th>Access to gym equipment <br />Group fitness classes <br />Personal training session/month</th>
            <th><button className='checkout-btn' onClick={handleRegister}>Check out</button></th>
          </tr>
          <tr className='tableRow'>
            <th>Premium</th>
            <th>💰12000</th>
            <th>12 months</th>
            <th>Access to gym equipment <br />Group fitness classes <br />Unlimited personal training sessions</th>
            <th><button className='checkout-btn' onClick={handleRegister}>Check out</button></th>
          </tr>
        </table>
      </div>

      <div className='offers'>
        <div className="promotion">
          <h2 className="exclusive">Exclusive offer </h2>
          <h2>Join Our Gym Today!</h2>
          <p>Get fit and stay healthy with our state-of-the-art equipment and expert trainers.</p>
          <p>Sign up now and get your first month free!</p>
          <button className='checkout-btn' id='offer-btn' onClick={handleSignup}>Sign up</button>
        </div>

        <div className="promotion-container">
          <h1 className="membership-head">Additional Offers</h1>
          <div className="promotion-offers">
            <h2>Refer a Friend, Get Rewarded!</h2>
            <p>Refer a friend to our gym and both of you will receive a discount on your membership fees.</p>
            <p>Spread the word and enjoy the benefits together! <span><button className="checkout-btn" onClick={handleRegister}>Checkout</button>
            </span></p>
          </div>

          <div className="promotion-offers">
            <h2>Group Classes for All Fitness Levels</h2>
            <p>Join our group fitness classes led by certified instructors. <br /> From yoga to high-intensity interval training, we have something for everyone.</p>
            <p>Check out our class schedule and start your fitness journey today! <span> <button className="checkout-btn" onClick={handleRegister}>Check out</button>
            </span></p>
          </div>
        </div>
      </div>
      <footer>
        <div className="footer">
          <p>&copy; 2024 Gym Registration App. All rights reserved.</p>
        </div>
      </footer>
    </div>


  );
}
