import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Courses.css';

function Courses() {
const [courses, setCourses] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
    const fetchCourses = async () => {
    try {
        const response = await axios.get('http://localhost:5000/api/courses');
        if (response.data.success) {
        setCourses(response.data.data);
        }
    } catch (error) {
        console.error('Error loading courses:', error);
    } finally {
        setLoading(false);
    }
    };
    fetchCourses();
}, []);

return (
    <div className="courses-wrapper">
    <div className="courses-container">
        <h2>Available Engineering Courses</h2>

        {loading ? (
        <p className="status-txt">Loading courses...</p>
        ) : courses.length === 0 ? (
        <p className="status-txt">No courses available at the moment.</p>
        ) : (
        <div className="courses-grid">
            {courses.map((course) => (
            <div className="course-card" key={course._id}>
                <h3>{course.title}</h3>
                <p className="desc">{course.description}</p>
                <div className="details">
                <span>⏱ {course.duration}</span>
                <span>💰 {course.fees}</span>
                </div>
            </div>
            ))}
        </div>
        )}
    </div>
    </div>
);
}

// YE LINE SABSE IMPORTANT HAI (Yahi missing thi)
export default Courses;
