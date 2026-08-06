import React from 'react';
import '../Gallery.css';

const Gallery = () => {
const galleryImages = [
    { id: 1, src: '/photo1.jpg', title: 'Campus Main Building' },
    { id: 2, src: '/photo2.jpg', title: 'Computer Lab' },
    { id: 3, src: '/photo3.jpg', title: 'Central Library' },
    { id: 4, src: '/photo4.jpg', title: 'Sports Complex' },
    { id: 5, src: '/photo5.jpg', title: 'Main Auditorium' },
    { id: 6, src: '/photo6.jpg', title: 'Seminar Hall' },
    { id: 7, src: '/photo7.jpg', title: 'Campus Canteen' },
];

return (
    <div className="gallery-container">
    <h1 className="gallery-title">College Photo Gallery</h1>
    <p className="gallery-subtitle">A glimpse of our campus facilities and student life</p>
    
    <div className="gallery-grid">
        {galleryImages.map((image) => (
        <div key={image.id} className="gallery-card">
            <img 
            src={image.src} 
            alt={image.title} 
            className="gallery-image"
            onError={(e) => {
                e.target.src = 'https://via.placeholder.com/400x300?text=Campus+Photo';
            }}
            />
            <div className="gallery-overlay">
            <span className="gallery-caption">{image.title}</span>
            </div>
        </div>
        ))}
    </div>
    </div>
);
};

export default Gallery;

