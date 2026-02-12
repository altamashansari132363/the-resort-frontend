import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import { Link, useNavigate } from 'react-router-dom';


const UserDashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [profile, setProfile] = useState('');
    const [packages, setPackages] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/user/profile');
                setProfile(response.data);
            } catch (error) {
                console.error("Failed to fetch profile");
            }
        };

        const fetchPackages = async () => {
            try {
                const response = await api.get('/packages');
                setPackages(response.data);
            } catch (error) {
                console.error("Failed to fetch packages");
            }
        };

        fetchProfile();
        fetchPackages();
    }, []);

    const handleBookNow = (pkg) => {
        navigate('/payment', { state: { selectedPackage: pkg } });
    };

    return (
        <>
            <div className="container pt-5" style={{ marginTop: '100px' }} >
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <div>
                        <h2>Welcome, <span className="text-primary">{user?.name || 'User'}</span>!</h2>
                        <p className="text-muted">Explore our resort packages and book your stay.</p>
                    </div>
                    <div>
                        <Link to="/my-bookings" className="btn btn-primary me-2">My Bookings</Link>
                        <button className="btn btn-outline-danger" onClick={logout}>Logout</button>
                    </div>
                </div>

                <div className="packages-section py-4">
                    <div className="text-center mb-5">
                        <h2 className="section-title">OUR PACKAGES</h2>
                        <p>Book your packages online and get hassle free entry to our WaterPark.</p>
                    </div>

                    <div className="row">
                        {packages.map((pkg) => (
                            <div className="col-lg-6 mb-4" key={pkg.id}>
                                <div className="package-card h-100 shadow-sm border-0 d-flex flex-column flex-md-row overflow-hidden"
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleBookNow(pkg)}>
                                    <div className="package-image" style={{ flex: '0 0 200px' }}>
                                        <img src={pkg.image} alt={pkg.name} className="h-100 w-100 object-fit-cover" />
                                    </div>
                                    <div className="package-details p-3 flex-grow-1">
                                        <h3 className="h5 mb-2">{pkg.name}</h3>
                                        <h4 className="h6 text-primary mb-2">{pkg.duration}</h4>
                                        <p className="small text-muted mb-0">{pkg.description}</p>
                                    </div>
                                    <div className="package-price p-3 bg-light d-flex flex-column justify-content-center align-items-center" style={{ flex: '0 0 120px' }}>
                                        <span className="price h4 mb-0 text-primary">₹{pkg.price}</span>
                                        <span className="duration small text-muted text-center">{pkg.duration}</span>
                                        <button className="book-btn btn btn-sm btn-primary mt-2" onClick={(e) => { e.stopPropagation(); handleBookNow(pkg); }}>BOOK NOW</button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="rules-section mt-5">
                    <div className="row">
                        <div className="col-md-6 mb-4">
                            <div className="rules-box p-4 bg-light rounded shadow-sm h-100">
                                <h3 className="h5 mb-3 text-primary">Book your packages online</h3>
                                <ul className="small">
                                    <li>Just click on Pay Now Button and make payment of our total package amount.</li>
                                    <li>Payment process will automatically select total Amount of your package. Enter your details and enter the Booking Date for which you are booking your package.</li>
                                    <li>Check Availability of rooms before booking below packages. Please first confirm your package availability on Week Ends.</li>
                                    <li>Book your packages 2 days before the date of commencement. No refund will be initiated in any case.</li>
                                </ul>
                            </div>
                        </div>

                        <div className="col-md-6 mb-4">
                            <div className="rules-box p-4 bg-light rounded shadow-sm h-100">
                                <h3 className="h5 mb-3 text-primary">Rules & Regulations</h3>
                                <ul className="small">
                                    <li><b>Breakfast</b> : 9AM To 11AM, <b>Lunch</b> : 1PM To 2.30PM, <b>Dinner</b> : 9PM To 11PM, <b>Dj</b> : 9AM To 4.30PM, <b>Pool</b> : 9AM To 4.30PM</li>
                                    <li>For your own health and safety appropriate swimwear is MUST when riding the slides / attractions.</li>
                                    <li>Wearing (sun)glasses and prescription lenses is not allowed when riding the slides/attractions.</li>
                                    <li>Look at each ride and see if you can safely participate – you are the best Judge of your limitations.</li>
                                    <li>Do not throw food / paper / plastic. Use garbage bins provided in the premises.</li>
                                    <li>The area is wet and slippery. Running around shall be risky.</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserDashboard;
