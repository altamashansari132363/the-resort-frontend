
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { Link } from 'react-router-dom';


const UserDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [profile, setProfile] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/user/profile');
                setProfile(response.data);
            } catch (error) {
                console.error("Failed to fetch profile");
            }
        };
        fetchProfile();
    }, []);

    return (
        <>
        <div className="container mt-5">
            <h2>User Dashboard</h2>
            <p>Welcome, User!</p>
            <div className="card">
                <div className="card-body">
                    <h5 className="card-title">Your Profile</h5>
                    <p className="card-text">{profile}</p>
                </div>
            </div>
            <button className="btn btn-danger mt-3" onClick={logout}>Logout</button>
        </div>
        <div>
            <div className="packages-section">
                <h2>OUR PACKAGES</h2>
                <p>Book your packages online and get hassle free entry to our WaterPark.</p>

                <div className="package-card">
                    <div className="package-image">
                        <img src="/section1.jpg" alt="Waterpark" />
                    </div>
                    <div className="package-details">
                        <h3>One Day Package</h3>
                        <h4>9AM to 5PM</h4>
                        <p>Breakfast/ Tea/ Coffee,<br />
                            Lunch (Veg/Non-Veg),<br />
                            Evening Tea/ Coffee,<br />
                            Child age 3 to 7 Yrs ₹400
                        </p>
                    </div>
                    <div className="package-price">
                        <span className="price">₹700</span>
                        <span className="duration">One Day</span>
                    </div>
                </div>

                <div className="package-card">
                    <div className="package-image">
                        <img src="/section1.jpg" alt="Waterpark" />
                    </div>
                    <div className="package-details">
                        <h3>Over Night Package</h3>
                        <h4>5PM to 5PM</h4>
                        <p>Breakfast/ Tea/ Coffee,<br />
                            Lunch (Veg/Non-Veg),<br />
                            Evening Tea/ Coffee,<br />
                            Child age 3 to 7 Yrs ₹700
                        </p>
                    </div>
                    <div className="package-price">
                        <span className="price">₹1400</span>
                        <span className="duration">Over Night</span>
                    </div>
                </div>

                <div className="package-card">
                    <div className="package-image">
                        <img src="/section1.jpg" alt="Waterpark" />
                    </div>
                    <div className="package-details">
                        <h3>Couple Package (Non Ac)</h3>
                        <h4>9AM to 5PM</h4>
                        <p>Breakfast/ Tea/ Coffee,<br />
                            Lunch (Veg/Non-Veg),<br />
                            Evening Tea/ Coffee,<br />
                        </p>
                    </div>
                    <div className="package-price">
                        <span className="price">₹2200</span>
                        <span className="duration">Non Ac Room</span>
                    </div>
                </div>

                <div className="package-card">
                    <div className="package-image">
                        <img src="/section1.jpg" alt="Waterpark" />
                    </div>
                    <div className="package-details">
                        <h3>Couple Package (Ac)</h3>
                        <h4>9AM to 5PM</h4>
                        <p>Breakfast/ Tea/ Coffee,<br />
                            Lunch (Veg/Non-Veg),<br />
                            Evening Tea/ Coffee,<br />
                        </p>
                    </div>
                    <div className="package-price">
                        <span className="price">₹2700</span>
                        <span className="duration">Ac Room</span>
                    </div>
                </div>
            </div>

            <div className="rules-section">
                {/* Left Column */}
                <div className="rules-box">
                    <h3>Book your packages online</h3>
                    <ul>
                        <li>Just click on Pay Now Button and make payment of only 10% Amount of your total package amount.</li>
                        <li>Payment process will automatically select 10% Amount of your package. Enter your details and enter the Booking Date for which you are booking your package. Remaining 90% Amount will be collected at the time of check-in.</li>
                        <li>Check Availability of rooms before booking below packages. Please first confirm your package availability on Week Ends.</li>
                        <li>Book your packages 2 days before the date of commencement. No refund will be initiated in any case.</li>
                    </ul>
                </div>

                {/* Right Column */}
                <div className="rules-box">
                    <h3>Rules & Regulations</h3>
                    <ul>
                        <li><b>Breakfast</b> : 9AM To 11AM, <b>Lunch</b> : 1PM To 2.30PM, <b>Dinner</b> : 9PM To 11PM, <b>Dj</b> : 9AM To 4.30PM, <b>Pool</b> : 9AM To 4.30PM</li>
                        <li>For your own health and safety appropriate swimwear is MUST when riding the slides / attractions.</li>
                        <li>Wearing (sun)glasses and prescription lenses is not allowed when riding the slides/attractions.</li>
                        <li>Look at each ride and see if you can safely participate – you are the best Judge of your limitations.</li>
                        <li>Do not throw food / paper / plastic. Use garbage bins provided in the premises.</li>
                        <li>The area is wet and slippery. Running around shall be risky.</li>
                    </ul>
                </div>
            </div>

            <div className="book-packages">
                <div className="book-packages-content">
                    <h2>BOOK <span>YOUR</span> PACKAGES...</h2>
                    <Link to="/book-now" className="book-btn">BOOK NOW</Link>
                </div>
            </div>
        </div>
        </>
    );
};

export default UserDashboard;
