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
const [document, setDocument] = useState(null);
const [message, setMessage] = useState('');
const [isError, setIsError] = useState(false);

const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
};

const handleFileChange = (e) => {
    setDocument(e.target.files[0]);
};

const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    if (document) data.append('document', document);

    await axios.post('http://localhost:5000/api/admissions', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });

    setMessage('Admission form submitted successfully!');
    setIsError(false);
    setFormData({ name: '', email: '', phone: '', course: '', address: '' });
    setDocument(null);
    } catch (err) {
    console.error(err);
    setMessage('Something went wrong. Please try again.');
    setIsError(true);
    }
};

return (
    <div className="admission-container">
    <div className="admission-header">
        <h2>Admission Form</h2>
        <p>Gandhi Engineering College (GEC), Bhubaneswar</p>
    </div>

    <form className="admission-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
        type="text"
        name="name"
        placeholder="Enter your full name"
        value={formData.name}
        onChange={handleChange}
        required
        />

        <label>Email</label>
        <input
        type="email"
        name="email"
        placeholder="Enter your email"
        value={formData.email}
        onChange={handleChange}
        required
        />

        <label>Phone Number</label>
        <input
        type="text"
        name="phone"
        placeholder="Enter your phone number"
        value={formData.phone}
        onChange={handleChange}
        required
        />

        <label>Course Applying For</label>
        <input
        type="text"
        name="course"
        placeholder="e.g. B.Tech CSE, MCA, MBA"
        value={formData.course}
        onChange={handleChange}
        required
        />

        <label>Address</label>
        <textarea
        name="address"
        placeholder="Enter your address"
        value={formData.address}
        onChange={handleChange}
        required
        />

        <label>Upload Document</label>
        <div className="file-input-wrapper">
        <input type="file" onChange={handleFileChange} />
        </div>

        <button type="submit" className="submit-btn">
        Submit Application
        </button>
    </form>

    {message && (
        <div className={`form-message ${isError ? 'error' : 'success'}`}>
        {message}
        </div>
    )}
    </div>
);
}

export default Admission;
