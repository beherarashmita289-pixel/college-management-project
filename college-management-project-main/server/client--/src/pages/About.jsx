import React from "react";
import "./About.css";

const departments = [
  "Computer Science",
  "Information Technology",
  "Mechanical Engineering",
  "Civil Engineering",
  "Electrical Engineering",
  "Electronics & Communication",
  "MBA",
  "BCA",
];

const faculty = [
  {
    title: "Experienced Faculty",
    desc: "Highly qualified professors with industry and research experience.",
  },
  {
    title: "Student Mentoring",
    desc: "Personal guidance and academic support for every student.",
  },
  {
    title: "Research & Innovation",
    desc: "Faculty actively involved in research, publications and innovation.",
  },
];

const infrastructure = [
  "Smart Classrooms",
  "Computer Laboratories",
  "Central Library",
  "Innovation Lab",
  "Sports Complex",
  "Seminar Hall",
  "Hostel Facility",
  "Transportation",
];

function About() {
  return (
    <div className="about-page">

      {/* Hero Section */}

      <section className="about-hero">
        <div className="overlay"></div>

        <div className="hero-content">
          <h1>Gandhi Engineering College</h1>
          <h2>About Our College</h2>
          <img
  src="/collegelogo.jpg"
  alt="Gandhi Engineering College Logo"
  className="college-logo"
/>
          <p>
            Empowering students with quality education, innovation,
            leadership and career excellence.
          </p>

          <button>Explore More</button>
        </div>
      </section>

      {/* History */}

      <section className="history-section">

        <div className="history-left">
          <span>ABOUT US</span>

          <h2>College History</h2>

          <p>
            Established with the vision of providing quality education,
            our institution has grown into one of the leading colleges
            offering undergraduate and postgraduate programs.
          </p>

          <p>
            We believe in academic excellence, practical learning,
            innovation, research and holistic development of students.
            Our graduates are successfully working in reputed companies
            across the country.
          </p>

          <button>Read More</button>

        </div>

        <div className="history-right">

          <div className="history-card">
            <h3>2006</h3>
            <p>Established</p>
          </div>

          <div className="history-card">
            <h3>3000+</h3>
            <p>Students</p>
          </div>

          <div className="history-card">
            <h3>250+</h3>
            <p>Faculty</p>
          </div>

          <div className="history-card">
            <h3>95%</h3>
            <p>Placement</p>
          </div>

        </div>

      </section>

      {/* Departments */}

      <section className="department-section">

        <h2>Departments</h2>

        <p>
          Our institution offers a wide range of academic departments
          focused on technical and professional education.
        </p>

        <div className="department-grid">

          {departments.map((dept, index) => (
            <div className="department-card" key={index}>
              <h3>{dept}</h3>
            </div>
          ))}

        </div>

      </section>

      {/* Faculty */}

      <section className="faculty-section">

        <h2>Faculty Details</h2>

        <div className="faculty-grid">

          {faculty.map((item, index) => (

            <div className="faculty-card" key={index}>

              <div className="icon-circle">
                🎓
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </section>

      {/* Infrastructure */}

      <section className="infra-section">

        <h2>Infrastructure</h2>

        <div className="infra-grid">

          {infrastructure.map((item, index) => (

            <div className="infra-card" key={index}>
              {item}
            </div>

          ))}

        </div>

      </section>

      {/* Statistics */}

      <section className="stats-section">

        <div className="stat-box">
          <h2>20+</h2>
          <p>Years of Excellence</p>
        </div>

        <div className="stat-box">
          <h2>20+</h2>
          <p>Departments</p>
        </div>

        <div className="stat-box">
          <h2>3000+</h2>
          <p>Students</p>
        </div>

        <div className="stat-box">
          <h2>250+</h2>
          <p>Faculty Members</p>
        </div>

      </section>

    </div>
  );
}

export default About;