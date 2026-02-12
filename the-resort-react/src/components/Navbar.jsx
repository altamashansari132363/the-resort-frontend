
import React, { useContext } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar navbar-expand-lg fixed-top">
            <div className="container">
                <Link className="navbar-brand fw-semibold" to="/">
                    <img src="/logo.png" alt="Logo" width="60" height="60" className="d-inline-block align-text-top" />
                </Link>

                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav"
                    aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="mainNav">
                    <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/" end>HOME</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/aboutus">ABOUT US</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/packages">PACKAGES</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/gallery">GALLERY</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/virtual-tour">VIRTUAL TOUR</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`} to="/contact-us">CONTACT US</NavLink>
                        </li>

                        {user ? (
                            <li className="nav-item dropdown ms-lg-3">
                                <a className="nav-link dropdown-toggle btn btn-outline-light" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    <i className="bi bi-person-circle fs-5"></i>
                                </a>
                                <ul className="dropdown-menu dropdown-menu-end">
                                    {user.role === 'ROLE_ADMIN' ? (
                                        <li><Link className="dropdown-item" to="/admin/dashboard">Dashboard</Link></li>
                                    ) : (
                                        <>
                                            <li><Link className="dropdown-item" to="/user/dashboard">Dashboard</Link></li>
                                            <li><Link className="dropdown-item" to="/my-bookings">My Bookings</Link></li>
                                        </>
                                    )}
                                    <li><hr className="dropdown-divider" /></li>
                                    <li><button className="dropdown-item text-danger" onClick={handleLogout}>Logout</button></li>
                                </ul>
                            </li>
                        ) : (
                            <li className="nav-item ms-lg-3 d-flex gap-2">
                                <Link className="btn btn-outline-light btn-sm" to="/login">Login</Link>
                                <Link className="btn btn-warning btn-sm" to="/register">Sign Up</Link>
                            </li>
                        )}

                        <li className="nav-item ms-lg-3">
                            <Link className="btn btn-primary px-3" to="/book-now">BOOK NOW</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
