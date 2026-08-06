import { useState } from "react";
import React from "react";
import "./Courses.css";

const ugCourses = [
  {
    title: "B.Tech Computer Science",
    duration: "4 Years",
    eligibility: "10+2 (PCM) with minimum 45%",
    career: "Software Engineer, AI Engineer, Data Scientist",
  },
  {
    title: "B.Tech Information Technology",
    duration: "4 Years",
    eligibility: "10+2 (PCM) with minimum 45%",
    career: "Web Developer, Cloud Engineer, Network Engineer",
  },
  {
    title: "B.Tech Mechanical Engineering",
    duration: "4 Years",
    eligibility: "10+2 (PCM) with minimum 45%",
    career: "Design Engineer, Production Engineer",
  },
  {
    title: "B.Tech Civil Engineering",
    duration: "4 Years",
    eligibility: "10+2 (PCM) with minimum 45%",
    career: "Site Engineer, Structural Engineer",
  },
  {
    title: "B.Tech Electrical Engineering",
    duration: "4 Years",
    eligibility: "10+2 (PCM) with minimum 45%",
    career: "Electrical Engineer, Power Systems",
  },
  {
    title: "BCA",
    duration: "3 Years",
    eligibility: "10+2 in any stream",
    career: "Software Developer, Web Developer",
  },
];

const pgCourses = [
  {
    title: "MBA",
    duration: "2 Years",
    eligibility: "Graduation from a recognized university",
    career: "Business Manager, HR Manager, Marketing Manager",
  },
  {
    title: "MCA",
    duration: "2 Years",
    eligibility: "Graduation with Mathematics",
    career: "Software Architect, System Analyst",
  },
  {
    title: "M.Tech",
    duration: "2 Years",
    eligibility: "B.Tech/B.E.",
    career: "Research Engineer, Professor",
  },
];

function Courses() {
  const [showPopup, setShowPopup] = useState(false);
  return (

    <div className="courses-page">

      <section className="courses-hero">
        <h1>Our Courses</h1>
        <p>
          Explore Undergraduate and Postgraduate programs designed to
          build successful careers with industry-focused learning.
        </p>
      </section>

      <section className="course-section">
        <h2>🎓 Undergraduate Programs (UG)</h2>

        <div className="course-grid">
          {ugCourses.map((course, index) => (
            <div className="course-card" key={index}>
              <h3>{course.title}</h3>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <p>
                <strong>Eligibility:</strong> {course.eligibility}
              </p>

              <p>
                <strong>Career:</strong> {course.career}
              </p>

              <button onClick={() => setShowPopup(true)}>
  Apply Now
</button>
            </div>
          ))}
        </div>
      </section>

      <section className="course-section">
        <h2>🎓 Postgraduate Programs (PG)</h2>

        <div className="course-grid">
          {pgCourses.map((course, index) => (
            <div className="course-card" key={index}>
              <h3>{course.title}</h3>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <p>
                <strong>Eligibility:</strong> {course.eligibility}
              </p>

              <p>
                <strong>Career:</strong> {course.career}
              </p>

              <button onClick={() => setShowPopup(true)}>
  Apply Now
</button>
            </div>
          ))}
        </div>
      </section>

      <section className="why-section">
        <h2>Why Choose Our Courses?</h2>

        <div className="why-grid">
          <div>✅ Industry-Oriented Curriculum</div>
          <div>👨‍🏫 Experienced Faculty</div>
          <div>💼 Placement Assistance</div>
          <div>🔬 Modern Laboratories</div>
          <div>📜 Certification Programs</div>
          <div>🚀 Internship Opportunities</div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Build Your Career?</h2>

        <p>
          Join thousands of successful students and begin your journey today.
        </p>

        <button onClick={() => setShowPopup(true)}>
  Apply for Admission
</button>
      </section>

{showPopup && (
  <div className="popup-overlay">
    <div className="popup">

      <h2>Apply for Admission</h2>

      <label>Course</label>
      <select>
        <option>B.Tech CSE</option>
        <option>B.Tech IT</option>
        <option>Mechanical</option>
        <option>Civil</option>
        <option>Electrical Engineering</option>
        <option>BCA</option>
        <option>MBA</option>
        <option>M.Tech</option>
        <option>MCA</option>
      </select>

      <label>Name</label>
      <input type="text" placeholder="Enter your name" />

      <label>Email</label>
      <input type="email" placeholder="Enter your email" />

      <label>Phone</label>
      <input type="tel" placeholder="Enter your phone number" />

      <button className="submit-btn">Submit</button>

      <button
        className="close-btn"
        onClick={() => setShowPopup(false)}
      >
        ✕ Close
      </button>

    </div>
  </div>
)}
    </div>
  );
}

export default Courses;