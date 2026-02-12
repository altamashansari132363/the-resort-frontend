
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import emailjs from 'emailjs-com';

const ContactUs = () => {
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.send("service_bgh3zn1", "template_z7vdi1y", formData, "N4p_BRzz_sNn81qRc")
            .then((result) => {
                alert("✅ Message Sent Successfully!");
                setFormData({ user_name: '', user_email: '', subject: '', message: '' });
            }, (error) => {
                alert("❌ Failed to Send! Error: " + JSON.stringify(error));
            });
    };

    return (
        <>
            <section className="page-header" style={{ background: "url('/slide1.jpg') no-repeat center center/cover" }}>
                <h1>CONTACT US</h1>
            </section>

            <nav className="container my-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Contact Us</li>
                </ol>
            </nav>

            <div className="contact-container">
                {/* Left: Contact Info */}
                <div className="contact-section">
                    <h2>CONTACT INFO</h2>
                    <ul className="contact-info">
                        <li><i className="bi bi-telephone-fill"></i> <b>Office :</b> 0250 2585277 / 9284389502</li>
                        <li><i className="bi bi-telephone-fill"></i> <b>Sudhir :</b> 9822883750 / 9284389502 / 7972504430</li>
                        <li><i className="bi bi-telephone-fill"></i> <b>Ashok :</b> 9226229673 / 9767709562 / 8208321207</li>
                        <li><i className="bi bi-telephone-fill"></i> <b>Vasant :</b> 9850730503 / 7798969399 / 8788752326</li>
                        <li><i className="bi bi-envelope-fill"></i> kshitijwaterpark@gmail.com</li>
                        <li><i className="bi bi-geo-alt-fill"></i> Vatar Jeladi Beach, Vatar School Stop,<br />Jeladi Road, Pin - 401301</li>
                    </ul>

                    <h2>SOCIAL MEDIA</h2>
                    <div className="social-icons">
                        <a href="#"><i className="bi bi-facebook"></i></a>
                        <a href="#"><i className="bi bi-instagram"></i></a>
                    </div>
                </div>

                {/* Right: Contact Form */}
                <div className="contact-form">
                    <h2>SEND YOUR MESSAGE</h2>
                    <form onSubmit={sendEmail}>
                        <input type="text" name="user_name" placeholder="Your Name" required value={formData.user_name} onChange={handleChange} />
                        <input type="email" name="user_email" placeholder="Your Email" required value={formData.user_email} onChange={handleChange} />
                        <input type="text" name="subject" placeholder="Subject" required value={formData.subject} onChange={handleChange} />
                        <textarea name="message" placeholder="Your Message" required value={formData.message} onChange={handleChange}></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>

            <br />
            <div className="book-packages">
                <div className="book-packages-content">
                    <h2>BOOK <span>YOUR</span> PACKAGES...</h2>
                    <Link to="/book-now" className="book-btn">BOOK NOW</Link>
                </div>
            </div>
        </>
    );
};

export default ContactUs;
