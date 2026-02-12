
import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
    return (
        <>
            {/* Header Section */}
            <section className="page-header" style={{ background: "url('/slide1.jpg') no-repeat center center/cover" }}>
                <h1>ABOUT US</h1>
            </section>

            {/* Breadcrumb */}
            <nav className="container my-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">About Us</li>
                </ol>
            </nav>

            {/* About Section */}
            <section className="container my-5">
                <div className="row align-items-center">
                    <div className="col-md-6 mb-4 mb-md-0">
                        <img src="/slide2.jpg" className="img-fluid rounded shadow" alt="About Image" />
                    </div>
                    <div className="col-md-6">
                        <h2 className="fw-bold">THE RESORT</h2>
                        <p><strong>The resort offers an exclusive cocoon of comfort that perfectly encapsulates the beauty of nature & the incomparable service. We provide a peaceful & nurturing environment for those who seek pure enjoyment & refreshment of the mind.</strong></p>
                        <p>Our resort is a synonym to fun and masti. We welcome you to Arnala’s biggest water park! Get all set to have a magical experience at the Resort. We are located just 1 min walking distance from Arnala beach…</p>
                    </div>
                </div>
            </section>

            {/* Counter Section */}
            <section className="counter-section">
                <div className="overlay">
                    <div className="container text-center">
                        <div className="row">
                            <div className="col-md-4">
                                <h2 className="counter">25</h2>
                                <p>YEAR EXPERIENCE</p>
                            </div>
                            <div className="col-md-4">
                                <h2 className="counter">1000</h2>
                                <p>HAPPY CUSTOMERS</p>
                            </div>
                            <div className="col-md-4">
                                <h2 className="counter">2000</h2>
                                <p>CAMPAIGN COMPLETED</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <br /><br />

            {/* Attractions */}
            <div className="attractions">
                <div className="attractions-left">
                    <h2>OUR ATTRACTIONS</h2>
                    <div className="attraction-item active">
                        <span className="icon">🏊</span> 4 Big Swimming Pools
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🎢</span> 15 Thrilling Water Slides
                    </div>
                    <div className="attraction-item">
                        <span className="icon">💃</span> 2 Rain Dance Floor
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🍴</span> Delicious Veg. & Non-Veg Food
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🏞️</span> Children Park
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🏨</span> A/C, Non A/C Rooms & Party Hall
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🏖️</span> 1 Minute Walkable Beach
                    </div>
                    <div className="attraction-item">
                        <span className="icon">🅿️</span> Big Parking Area, Beach Parking Available
                    </div>
                </div>
                <div className="attractions-right">
                    <img src="/section2.jpg" alt="Attractions" />
                </div>
            </div>
            <br /><br />

            {/* Book Packages CTA */}
            <div className="book-packages">
                <div className="book-packages-content">
                    <h2>BOOK <span>YOUR</span> PACKAGES...</h2>
                    <Link to="/book-now" className="book-btn">BOOK NOW</Link>
                </div>
            </div>
        </>
    );
};

export default AboutUs;
