// import React from "react";
// import "./About.css";

// const departments = [
//   "Computer Science",
//   "Information Technology",
//   "Mechanical Engineering",
//   "Civil Engineering",
//   "Electrical Engineering",
//   "Electronics & Communication",
//   "MBA",
//   "BCA",
// ];

// const faculty = [
//   {
//     title: "Experienced Faculty",
//     desc: "Highly qualified professors with industry and research experience.",
//   },
//   {
//     title: "Student Mentoring",
//     desc: "Personal guidance and academic support for every student.",
//   },
//   {
//     title: "Research & Innovation",
//     desc: "Faculty actively involved in research, publications and innovation.",
//   },
// ];

// const infrastructure = [
//   "Smart Classrooms",
//   "Computer Laboratories",
//   "Central Library",
//   "Innovation Lab",
//   "Sports Complex",
//   "Seminar Hall",
//   "Hostel Facility",
//   "Transportation",
// ];

// function About() {
//   return (
//     <div className="about-page">

//       {/* Hero Section */}

//       <section className="about-hero">
//         <div className="overlay"></div>

//         <div className="hero-content">
//           <h1>About Our College</h1>

//           <p>
//             Empowering students with quality education, innovation,
//             leadership and career excellence.
//           </p>

//           <button>Explore More</button>
//         </div>
//       </section>

//       {/* History */}

//       <section className="history-section">

//         <div className="history-left">
//           <span>ABOUT US</span>

//           <h2>College History</h2>

//           <p>
//             Established with the vision of providing quality education,
//             our institution has grown into one of the leading colleges
//             offering undergraduate and postgraduate programs.
//           </p>

//           <p>
//             We believe in academic excellence, practical learning,
//             innovation, research and holistic development of students.
//             Our graduates are successfully working in reputed companies
//             across the country.
//           </p>

//           <button>Read More</button>

//         </div>

//         <div className="history-right">

//           <div className="history-card">
//             <h3>1998</h3>
//             <p>Established</p>
//           </div>

//           <div className="history-card">
//             <h3>6000+</h3>
//             <p>Students</p>
//           </div>

//           <div className="history-card">
//             <h3>250+</h3>
//             <p>Faculty</p>
//           </div>

//           <div className="history-card">
//             <h3>95%</h3>
//             <p>Placement</p>
//           </div>

//         </div>

//       </section>

//       {/* Departments */}

//       <section className="department-section">

//         <h2>Departments</h2>

//         <p>
//           Our institution offers a wide range of academic departments
//           focused on technical and professional education.
//         </p>

//         <div className="department-grid">

//           {departments.map((dept, index) => (
//             <div className="department-card" key={index}>
//               <h3>{dept}</h3>
//             </div>
//           ))}

//         </div>

//       </section>

//       {/* Faculty */}

//       <section className="faculty-section">

//         <h2>Faculty Details</h2>

//         <div className="faculty-grid">

//           {faculty.map((item, index) => (

//             <div className="faculty-card" key={index}>

//               <div className="icon-circle">
//                 🎓
//               </div>

//               <h3>{item.title}</h3>

//               <p>{item.desc}</p>

//             </div>

//           ))}

//         </div>

//       </section>

//       {/* Infrastructure */}

//       <section className="infra-section">

//         <h2>Infrastructure</h2>

//         <div className="infra-grid">

//           {infrastructure.map((item, index) => (

//             <div className="infra-card" key={index}>
//               {item}
//             </div>

//           ))}

//         </div>

//       </section>

//       {/* Statistics */}

//       <section className="stats-section">

//         <div className="stat-box">
//           <h2>25+</h2>
//           <p>Years of Excellence</p>
//         </div>

//         <div className="stat-box">
//           <h2>20+</h2>
//           <p>Departments</p>
//         </div>

//         <div className="stat-box">
//           <h2>6000+</h2>
//           <p>Students</p>
//         </div>

//         <div className="stat-box">
//           <h2>250+</h2>
//           <p>Faculty Members</p>
//         </div>

//       </section>

//     </div>
//   );
// }

// export default About;
// import React from "react";

// function Courses() {
//   return (
//     <div style={{ padding: "40px" }}>
//       <h1>Our Courses</h1>

//       <ul>
//         <li>B.Tech Computer Science & Engineering</li>
//         <li>B.Tech Information Technology</li>
//         <li>B.Tech Mechanical Engineering</li>
//         <li>B.Tech Civil Engineering</li>
//         <li>B.Tech Electrical Engineering</li>
//         <li>B.Tech Electronics & Communication</li>
//         <li>MBA</li>
//         <li>BCA</li>
//       </ul>
//     </div>
//   );
// }

// export default Courses;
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
  return (
    <div className="courses-page">

      {/* Hero Section */}
      <section className="courses-hero">
        <h1>Our Courses</h1>
        <p>
          Explore Undergraduate and Postgraduate programs designed to
          build successful careers with industry-focused learning.
        </p>
      </section>

      {/* UG Courses */}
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

              <button>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* PG Courses */}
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

              <button>Apply Now</button>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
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

      {/* CTA */}
      <section className="cta-section">
        <h2>Ready to Build Your Career?</h2>

        <p>
          Join thousands of successful students and begin your journey today.
        </p>

        <button>Apply for Admission</button>
      </section>

    </div>
  );
}

export default Courses;