
import React from 'react';
import { Link } from 'react-router-dom';

const VirtualTour = () => {
    return (
        <>
            <section className="page-header" style={{ background: "url('/slide1.jpg') no-repeat center center/cover" }}>
                <h1>VIRTUAL TOUR</h1>
            </section>

            <nav className="container my-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Virtual Tour</li>
                </ol>
            </nav>

            <section className="virtual-tour text-center py-5">
                <div className="container">
                    <h2>Enjoy the 360° Virtual Tour of our Resort</h2>
                    <p>Captured by <b>NK360</b>, Google Verified & Trusted 360° Photographer.</p>

                    <div className="tour-frame mt-4">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!4v1755889204973!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ013dnZoQWc.!2m2!1d19.43594737710812!2d72.75615383617924!3f118.65!4f-3.1099999999999994!5f0.4000000000000002"
                            width="100%"
                            height="500"
                            style={{ border: 0, borderRadius: '10px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe><br /><br />
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!4v1755889204973!6m8!1m7!1sCAoSFkNJSE0wb2dLRUlDQWdJQ013dnZoQWc.!2m2!1d19.43594737710812!2d72.75615383617924!3f118.65!4f-3.1099999999999994!5f0.4000000000000002"
                            width="100%"
                            height="500"
                            style={{ border: 0, borderRadius: '10px' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade">
                        </iframe>
                    </div>
                </div>
            </section>

            <div className="book-packages">
                <div className="book-packages-content">
                    <h2>BOOK <span>YOUR</span> PACKAGES...</h2>
                    <Link to="/book-now" className="book-btn">BOOK NOW</Link>
                </div>
            </div>
        </>
    );
};

export default VirtualTour;
