import React from 'react'
import './help.css'

export default function Help() {
  return (
    <div className='help'>
         <h2>FAQ</h2>
      <section>
        <h3>Memberships</h3>
        <p>1. How can I sign up for a membership?</p>
        <p>2. What are the different types of memberships offered?</p>
        <p>3. Can I upgrade or downgrade my membership?</p>
      </section>
      <section>
        <h3>Facilities</h3>
        <p>1. What facilities are available at your gym?</p>
        <p>2. Are there any classes included in the membership?</p>
        <p>3. Is there parking available?</p>
      </section>
      <section>
        <h3>Policies</h3>
        <p>1. What is your cancellation policy?</p>
        <p>2. Are there any age restrictions?</p>
        <p>3. What are the gym's operating hours?</p>
      </section>

      <h2>Contact Support</h2>
      <p>For any further assistance or inquiries, please contact our customer support team:</p>
      <ul>
        <li>Phone: 123-456-7890</li>
        <li>Email: support@gym.com</li>
        <li>Address: 123 Fitness Street, City, Country</li>
      </ul>

      <h2>Live Chat</h2>
      <p>Need instant assistance? Chat with our support team now!</p>
      <footer>
        <div className="footer">
          <p>&copy; 2024 Gym Registration App. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
