import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './AdmissionDashboard.css';

function AdmissionDashboard() {
const [admissions, setAdmissions] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    fetchAdmissions();
}, []);

const fetchAdmissions = async () => {
    try {
    const res = await axios.get('http://localhost:5000/api/admissions');
    setAdmissions(res.data);
    } catch (err) {
    console.error(err);
    } finally {
    setLoading(false);
    }
};

const handleDelete = async (id) => {
    try {
    await axios.delete(`http://localhost:5000/api/admissions/${id}`);
    setAdmissions(admissions.filter((a) => a._id !== id));
    } catch (err) {
    console.error(err);
    }
};

if (loading) return <p className="dashboard-loading">Loading...</p>;

return (
    <div className="dashboard-container">
    <h2 className="dashboard-title">Admission Dashboard</h2>
    <table className="dashboard-table">
        <thead>
        <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Action</th>
        </tr>
        </thead>
        <tbody>
        {admissions.length === 0 ? (
            <tr>
            <td colSpan="5" className="no-data">No admissions yet</td>
            </tr>
        ) : (
            admissions.map((a) => (
            <tr key={a._id}>
                <td>{a.name}</td>
                <td>{a.email}</td>
                <td>{a.phone}</td>
                <td>{a.course}</td>
                <td>
                <button className="delete-btn" onClick={() => handleDelete(a._id)}>
                    Delete
                </button>
                </td>
            </tr>
            ))
        )}
        </tbody>
    </table>
    </div>
);
}

export default AdmissionDashboard;