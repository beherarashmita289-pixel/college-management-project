import React, { useState } from 'react';
import axios from 'axios';
import './Admission.css';

function Admission() {
const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    address: ''
});
const [file, setFile] = useState(null);
const [message, setMessage] = useState('');
const [isSuccess, setIsSuccess] = useState(false);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleFileChange = (e) => {
    setFile(e.target.files[0]);
};

const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    const data = new FormData();
    data.append('name', formData.name);
    data.append('email', formData.email);
    data.append('phone', formData.phone);
    data.append('course', formData.course);
    data.append('address', formData.address);
    if (file) {
    data.append('document', file);
    }

    try {
    const response = await axios.post('http://localhost:5000/api/admission', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    if (response.data.success) {
        setIsSuccess(true);
        setMessage('Application Submitted Successfully!');
        setFormData({ name: '', email: '', phone: '', course: '', address: '' });
        setFile(null);
    }
    } catch (error) {
    console.error('Error submitting form:', error);
    setIsSuccess(false);
    setMessage('Something went wrong. Please check if backend server is running on port 5000.');
    }
};

return (
    <div className="admission-wrapper">
    <div className="admission-container">
        <h2>Admission Form</h2>
        <form onSubmit={handleSubmit}>
        <div className="form-group">
            <label>Full Name:</label>
            <input 
            type="text" 
            name="name" 
            placeholder="Enter your full name"
            value={formData.name} 
            onChange={handleChange} 
            required 
            />
        </div>

        <div className="form-group">
            <label>Email:</label>
            <input 
            type="email" 
            name="email" 
            placeholder="Enter your email"
            value={formData.email} 
            onChange={handleChange} 
            required 
            />
        </div>

        <div className="form-group">
            <label>Phone:</label>
            <input 
            type="text" 
            name="phone" 
            placeholder="Enter your phone number"
            value={formData.phone} 
            onChange={handleChange} 
            required 
            />
        </div>

        <div className="form-group">
            <label>Course Applying For:</label>
            <input 
            type="text" 
            name="course" 
            placeholder="e.g. B.TECH"
            value={formData.course} 
            onChange={handleChange} 
            required 
            />
        </div>

        <div className="form-group">
            <label>Address:</label>
            <textarea 
            name="address" 
            placeholder="Enter your address"
            value={formData.address} 
            onChange={handleChange} 
            required 
            />
        </div>

        <div className="form-group">
            <label>Upload Document:</label>
            <input 
            type="file" 
            className="file-input" 
            onChange={handleFileChange} 
            />
        </div>

        <button type="submit" className="submit-btn">
            Submit Application
        </button>
        </form>

        {message && (
        <p className={`status-message ${isSuccess ? 'success' : 'error'}`}>
            {message}
        </p>
        )}
    </div>
    </div>
);
}

export default Admission;