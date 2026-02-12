
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-dark text-white pt-5 pb-4">
            <div className="container">
                <div className="row">

                    {/* Logo + Address */}
                    <div className="col-md-3 mb-4">
                        <h5 className="fw-bold text-info">THE RESORT<br />And Beach Resort</h5>
                        <p><i className="bi bi-geo-alt-fill text-warning"></i> Vatar Jeladi Beach,<br />
                            Vatar School Stop,<br />
                            Jeladi Road, Pin - 401301</p>
                        <p><i className="bi bi-envelope-fill text-warning"></i> theresort@gmail.com</p>
                        <div>
                            <a href="#" className="btn btn-warning btn-sm me-2"><i className="bi bi-facebook"></i></a>
                            <a href="#" className="btn btn-warning btn-sm"><i className="bi bi-instagram"></i></a>
                        </div>
                    </div>

                    {/* Contact Numbers */}
                    <div className="col-md-3 mb-4">
                        <h5 className="fw-bold">CONTACT US</h5>
                        <p><i className="bi bi-telephone-fill text-warning"></i> 0250 2585277 / 9284389502</p>
                        <p><i className="bi bi-telephone-fill text-warning"></i> 9822883750 / 9284389502 / 7972504430</p>
                        <p><i className="bi bi-telephone-fill text-warning"></i> 9226229673 / 9767709562 / 8208321207</p>
                        <p><i className="bi bi-telephone-fill text-warning"></i> 9850730503 / 7798969399 / 8788752326</p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-3 mb-4">
                        <h5 className="fw-bold">QUICK LINKS</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-white text-decoration-none">HOME</Link></li>
                            <li><Link to="/aboutus" className="text-white text-decoration-none">ABOUT US</Link></li>
                            <li><Link to="/packages" className="text-white text-decoration-none">PACKAGES</Link></li>
                            <li><Link to="/gallery" className="text-white text-decoration-none">GALLERY</Link></li>
                            <li><Link to="/virtual-tour" className="text-white text-decoration-none">VIRTUAL TOUR</Link></li>
                            <li><Link to="/contact-us" className="text-white text-decoration-none">CONTACT US</Link></li>
                            <li><Link to="/book-now" className="text-white text-decoration-none">BOOK NOW</Link></li>
                        </ul>
                    </div>

                    {/* Google Map */}
                    <div className="col-md-3 mb-4">
                        <h5 className="fw-bold">GET IN TOUCH</h5>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.942377855982!2d72.82583321490086!3d19.08152848708674!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c630c6d9af2f%3A0x8a01807d7d6b6f6a!2sJuhu%20Beach!5e0!3m2!1sen!2sin!4v1613655112845!5m2!1sen!2sin"
                            width="100%" height="200" style={{ border: 0 }} allowFullScreen="" loading="lazy">
                        </iframe>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="text-center py-3 bg-black text-white">
                <p className="mb-0">&copy; 2025 THE RESORT | All Rights Reserved</p>
            </div>
        </footer>
    );
};

export default Footer;
