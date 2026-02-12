
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <>
            <div id="myCarousel" className="carousel slide" data-bs-ride="carousel">
                {/* Indicators */}
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#myCarousel" data-bs-slide-to="2"></button>
                </div>

                {/* Slides */}
                <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img src="/slide1.jpg" className="d-block w-100 hero-img" alt="Slide 1" />
                        <div className="carousel-caption d-none d-md-block">
                            <h1>WELCOME TO THE RESORT</h1>
                            <p>Discover an exciting new world at THE RESORT, For people seeking a great holiday retreat that also offers a glimpse into the rich traditional beach culture, THE RESORT is just perfect.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/slide2.jpg" className="d-block w-100 hero-img" alt="Slide 2" />
                        <div className="carousel-caption d-none d-md-block">
                            <h1>WELCOME TO THE RESORT</h1>
                            <p>Discover an exciting new world at THE RESORT, For people seeking a great holiday retreat that also offers a glimpse into the rich traditional beach culture, THE RESORT is just perfect.</p>
                        </div>
                    </div>
                    <div className="carousel-item">
                        <img src="/slide3.jpg" className="d-block w-100 hero-img" alt="Slide 3" />
                        <div className="carousel-caption d-none d-md-block">
                            <h1>WELCOME TO THE RESORT</h1>
                            <p>Discover an exciting new world at THE RESORT, For people seeking a great holiday retreat that also offers a glimpse into the rich traditional beach culture, THE RESORT is just perfect.</p>
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <button className="carousel-control-prev" type="button" data-bs-target="#myCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#myCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>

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
                        <Link className="btn btn-primary px-3" to="/aboutus">READ MORE</Link>
                    </div>
                </div>
            </section>

            {/* Packages Section */}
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
                {/* Added extra packages snippet for completeness as per index.html */}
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

            {/* Attractions Services */}
            <div className="attractions">
                <div className="attractions-left">
                    <h2>OUR AWESOME SERVICES</h2>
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

export default Home;
