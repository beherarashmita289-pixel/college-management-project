import React, { useState } from 'react';

const Contact = () => {
const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
});

const [submitted, setSubmitted] = useState(false);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => {
    setSubmitted(false);
    }, 4000);
};

return (
    <div style={styles.container}>
    <h1 style={styles.title}>Contact Us</h1>
    <p style={styles.subtitle}>Have questions? Get in touch with our admissions & inquiry team.</p>

    <div style={styles.contentGrid}>
        {/* Left Side: Contact Details */}
        <div style={styles.infoCard}>
        <h2 style={styles.infoHeading}>Reach Out To Us</h2>
        <p style={styles.infoText}>We are here to assist you with admissions, course details, and campus inquiries.</p>

        <div style={styles.detailItem}>
            <strong>📍 Address:</strong>
            <p style={styles.detailText}>Gandhi Engineering College (GEC), Bhubaneswar, Odisha - 752054</p>
        </div>

        <div style={styles.detailItem}>
            <strong>📞 Phone:</strong>
            <p style={styles.detailText}>+91 98765 43210 / +91 674 2111111</p>
        </div>

        <div style={styles.detailItem}>
            <strong>✉️ Email:</strong>
            <p style={styles.detailText}>admissions@gec.edu.in / info@gec.edu.in</p>
        </div>

        <div style={styles.detailItem}>
            <strong>⏰ Working Hours:</strong>
            <p style={styles.detailText}>Monday - Saturday: 9:00 AM - 5:00 PM</p>
        </div>
        </div>

        {/* Right Side: Inquiry Form */}
        <div style={styles.formCard}>
        <h2 style={styles.formHeading}>Send Us a Message</h2>
        
        {submitted && (
            <div style={styles.successMessage}>
            ✅ Thank you! Your message has been sent successfully.
            </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your name"
                required
                style={styles.input}
            />
            </div>

            <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                style={styles.input}
            />
            </div>

            <div style={styles.inputGroup}>
            <label style={styles.label}>Subject</label>
            <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Inquiry Topic / Admission Question"
                required
                style={styles.input}
            />
            </div>

            <div style={styles.inputGroup}>
            <label style={styles.label}>Message</label>
            <textarea
                name="message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                required
                style={styles.textarea}
            ></textarea>
            </div>

            <button type="submit" style={styles.button}>Send Message</button>
        </form>
        </div>
    </div>
    </div>
);
};

