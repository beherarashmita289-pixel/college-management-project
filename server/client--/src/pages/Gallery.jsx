import React, { useState } from 'react';
import './Gallery.css';

const galleryImages = [
{
    id: 1,
    title: "Main Campus View",
    category: "Campus",
    url: "/college.jpg"
},
{
    id: 2,
    title: "Academic Building & Labs",
    category: "Campus",
    url: "/photo1.jpg"
},
{
    id: 3,
    title: "Computer & Tech Lab",
    category: "Labs",
    url: "/photo2.jpg"
},
{
    id: 4,
    title: "Central Library",
    category: "Campus",
    url: "/photo3.jpg"
},
{
    id: 5,
    title: "Campus Events & Workshops",
    category: "Events",
    url: "/photo5.jpg"
},
{
    id: 6,
    title: "Sports & Activities Arena",
    category: "Sports",
    url: "/photo6.jpg"
},
{
    id: 7,
    title: "Student Activity Center",
    category: "Events",
    url: "/photo7.jpg"
}
];

function Gallery() {
const [activeCategory, setActiveCategory] = useState('All');

const categories = ['All', 'Campus', 'Labs', 'Events', 'Sports'];

const filteredImages = activeCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

return (
    <div className="gallery-wrapper">
    <div className="gallery-container">
        <h2>Campus Gallery</h2>
        <p className="gallery-sub">Explore campus life, events, and modern infrastructure.</p>

        {/* Filter Buttons */}
        <div className="filter-buttons">
        {categories.map((cat) => (
            <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
            >
            {cat}
            </button>
        ))}
        </div>

        {/* Image Grid */}
        <div className="gallery-grid">
        {filteredImages.map((item) => (
            <div className="gallery-card" key={item.id}>
            <img src={item.url} alt={item.title} loading="lazy" />
            <div className="card-overlay">
                <span className="category-tag">{item.category}</span>
                <h3>{item.title}</h3>
            </div>
            </div>
        ))}
        </div>
    </div>
    </div>
);
}

export default Gallery;
