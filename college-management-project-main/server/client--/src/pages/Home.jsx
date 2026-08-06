import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const highlights = [
  {
    title: "Smart Classrooms",
    desc: "Technology-enabled classrooms for an interactive learning experience.",
  },
  {
    title: "Modern Laboratories",
    desc: "Well-equipped laboratories for practical and research activities.",
  },
  {
    title: "Central Library",
    desc: "Thousands of books, journals and digital learning resources.",
  },
  {
    title: "Sports Facilities",
    desc: "Indoor and outdoor sports facilities for overall student development.",
  },
];

function Home() {
  return (
    <div className="home">

      <section className="hero">

        <div className="hero-content">
                  <img
  src="/collegelogo.jpg"
  alt="Gandhi Engineering College Logo"
  className="college-logo"
/>

          <h1>Welcome to Gandhi Engineering College</h1>

          <p>
            Empowering students through quality education,
            innovation and excellence.
          </p>

          <Link to="/courses">
  <button>Explore Courses</button>
</Link>

        </div>

      </section>

      <section className="intro">

        <div className="intro-left">

          <h2>College Introduction</h2>

          <p>
            Gandhi Engineering College is committed to providing quality education
            through academic excellence, innovation and practical
            learning. Our institution focuses on developing skilled,
            responsible and industry-ready graduates.
          </p>

          <p>
            With experienced faculty, modern infrastructure and a
            student-centered learning environment, we prepare students
            for successful careers and lifelong learning.
          </p>

        </div>

        <div className="intro-right">

          <div className="intro-card">
            <h3>25+</h3>
            <span>Years of Excellence</span>
          </div>

          <div className="intro-card">
            <h3>6000+</h3>
            <span>Students</span>
          </div>

          <div className="intro-card">
            <h3>250+</h3>
            <span>Faculty</span>
          </div>

          <div className="intro-card">
            <h3>95%</h3>
            <span>Placement</span>
          </div>

        </div>

      </section>

      <section className="principal">

        <h2>Principal's Message</h2>

        <p>
          "Welcome to our institution. We believe education is the
          foundation for building a brighter future. Our mission is to
          nurture knowledge, values and leadership while preparing
          students to face global challenges with confidence."
        </p>

        <h4>- Principal</h4>

      </section>
      <section className="vision">

        <div className="vision-card">

          <h2>Vision</h2>

          <p>
            To become a centre of excellence in higher education,
            research and innovation while creating globally competent
            professionals.
          </p>

        </div>

        <div className="vision-card">

          <h2>Mission</h2>

          <p>
            To provide quality education, encourage innovation,
            strengthen ethical values and empower students through
            practical learning.
          </p>

        </div>

      </section>

      <section className="highlights">

        <h2>Campus Highlights</h2>

        <div className="highlight-grid">

          {highlights.map((item, index) => (

            <div className="highlight-card" key={index}>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default Home;