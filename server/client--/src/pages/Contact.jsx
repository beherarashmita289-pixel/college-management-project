
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
const [submitted, setSubmitted] = useState(false);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
};

return (
    <div className="contact-wrapper">
    <div className="contact-container">
        <h2>Contact Us</h2>
        <p className="contact-sub">Have questions? Reach out to us anytime.</p>

        <div className="contact-content">
        <div className="contact-info">
            <div className="info-card">
            <h3>📍 Location</h3>
            <p>Gandhi Engineering College (GEC)</p>
            <p>Bhubaneswar, Odisha</p>
            </div>
            <div className="info-card">
            <h3>📧 Email Us</h3>
            <p>info@gec.ac.in</p>
            <p>admissions@gec.ac.in</p>
            </div>
            <div className="info-card">
            <h3>📞 Call Us</h3>
            <p>+91 98765 43210</p>
            <p>0674 - 2345678</p>
            </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" placeholder="Your Full Name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" placeholder="Your Email Address" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
            <label>Subject</label>
            <input type="text" name="subject" placeholder="Subject / Query Topic" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
            <label>Message</label>
            <textarea name="message" placeholder="Write your message here..." value={formData.message} onChange={handleChange} required />
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
            {submitted && <p className="status-message success">Message sent successfully!</p>}
        </form>
        </div>
    </div>
    </div>
);
}

export default Contact;