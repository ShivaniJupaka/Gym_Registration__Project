import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';
import './navbar.css';

export default function Navbar() {
    const [loginStatus, setLoginStatus] = useState(false)
    useEffect(() => {
        const login = sessionStorage.getItem('login');
        setLoginStatus(login)
    }, [])

    useEffect(() => {
        console.log(loginStatus)
    }, [loginStatus])

    const handleLogout=()=>{
        setLoginStatus(false);
    }

    return (
        <>
            <nav className="navbar navbar-expand-lg " id='nav'>
                <div className="container-fluid" >
                    <a className="navbar-brand" to="#"><img src="/Assets/gym-logo.jpg"className='logo' alt="logo" /></a>
                    <div className="collapse navbar-collapse" id="navbarText">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0" >
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/" >Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/membership">Membership</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/schedule">Schedule</Link>
                            </li><li className="nav-item">
                                <Link className="nav-link" to="/classes">Classes</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/aminities">Amenities</Link>
                            </li>
                        </ul>
                        <span className="navbar-text">
                            <li className="nav-item dropdown">
                                <a className="nav-link " to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <img className='profile' src="/assets/profile.png" alt="" />
                                </a>
                                <ul className="dropdown-menu" id="profile-ul">
                                    <li><Link className="dropdown-item" to="/profile">Profile</Link></li>
                                    <li><Link className="dropdown-item" to="/registration">Registration</Link></li>
                                    <li><Link className="dropdown-item" to="/about">About</Link></li>
                                    <li><Link className="dropdown-item" to="/help">Help?</Link></li>
                                    <li><button className="dropdown-item" onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </li>
                            {loginStatus ? <Link to='/bookings' className='btn btn-primary'>Bookings</Link>  : <button type="button" className="btn btn-primary"><Link to="/login">Login</Link></button>}
                        </span>
                    </div>
                </div>
            </nav>
        </>
    )
}
