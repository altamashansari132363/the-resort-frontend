
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
    // Generate image list based on what was seen in the directory (img1.jpg to img12.jpg)
    // The HTML repeated them, so I will mimic that or just show them once. The HTML showed them multiple times.
    // I'll show them once for cleaner code, or repeat if desired. The HTML had 3 sets of img1-12.
    // I will use an array.

    const images = [
        "/img1.jpg", "/img2.jpg", "/img3.jpg", "/img4.jpg", "/img5.jpg", "/img6.jpg",
        "/img7.jpg", "/img8.jpg", "/img9.jpg", "/img10.jpg", "/img11.jpg", "/img12.jpg",
        "/img1.jpg", "/img2.jpg", "/img3.jpg", "/img4.jpg", "/img5.jpg", "/img6.jpg",
        "/img7.jpg", "/img8.jpg", "/img9.jpg", "/img10.jpg", "/img11.jpg", "/img12.jpg",
        "/img1.jpg", "/img2.jpg", "/img3.jpg", "/img4.jpg", "/img5.jpg", "/img6.jpg",
        "/img7.jpg", "/img8.jpg", "/img9.jpg", "/img10.jpg", "/img11.jpg", "/img12.jpg"
    ];

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (index) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
    };

    const nextImage = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevImage = (e) => {
        e.stopPropagation();
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    return (
        <>
            <section className="page-header" style={{ background: "url('/slide1.jpg') no-repeat center center/cover" }}>
                <h1>GALLERY</h1>
            </section>

            <nav className="container my-3" aria-label="breadcrumb">
                <ol className="breadcrumb">
                    <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                    <li className="breadcrumb-item active" aria-current="page">Gallery</li>
                </ol>
            </nav>

            <div className="packages-section">
                <h2>Check Out Our Image Gallery</h2>
                <p>Enjoy the beautiful view of us. Just 1 minute walkable distance from beach</p>
            </div>

            <div className="gallery">
                {images.map((src, index) => (
                    <img
                        key={index}
                        src={src}
                        alt="Waterpark Image"
                        onClick={() => openLightbox(index)}
                    />
                ))}
            </div>

            {/* Lightbox */}
            {lightboxOpen && (
                <div id="lightbox" className="lightbox" style={{ display: 'block' }} onClick={closeLightbox}>
                    <span className="close" onClick={closeLightbox}>&times;</span>
                    <span className="prev" onClick={prevImage}>&#10094;</span>
                    <img className="lightbox-content" id="lightbox-img" src={images[currentIndex]} onClick={(e) => e.stopPropagation()} />
                    <span className="next" onClick={nextImage}>&#10095;</span>
                </div>
            )}

            <div className="book-packages">
                <div className="book-packages-content">
                    <h2>BOOK <span>YOUR</span> PACKAGES...</h2>
                    <Link to="/book-now" className="book-btn">BOOK NOW</Link>
                </div>
            </div>
        </>
    );
};

export default Gallery;
