import React from "react";
import "./Notice.css";

const latestNotices = [
  {
    title: "B.Tech 3rd Semester Classes Commence",
    date: "06 Aug 2026",
    desc: "Classes for the 3rd semester will begin from 12 August 2026.",
  },
  {
    title: "Internal Examination Schedule",
    date: "04 Aug 2026",
    desc: "The timetable for Internal Examination has been published.",
  },
];

const events = [
  {
    title: "Tech Fest 2026",
    date: "15 Aug 2026",
    place: "College Auditorium",
  },
  {
    title: "Placement Drive",
    date: "20 Aug 2026",
    place: "Seminar Hall",
  },
];

const circulars = [
  "Holiday Notice",
  "Anti-Ragging Guidelines",
  "Library Rules",
];

const downloads = [
  "Academic Calendar.pdf",
  "Exam Schedule.pdf",
  "Holiday List.pdf",
  "Admission Brochure.pdf",
];

function Notice() {
  return (
    <div className="notice-page">

      {/* Hero */}

      <section className="notice-hero">

        <h1>Notices & Announcements</h1>

        <p>
          Stay updated with the latest notices, events, circulars and
          downloadable documents.
        </p>

      </section>

      {/* Latest Notices */}

      <section className="notice-section">

        <h2>Latest Notices</h2>

        <div className="notice-grid">

          {latestNotices.map((item, index) => (
            <div className="notice-card" key={index}>

              <span className="date">{item.date}</span>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button>Read More</button>

            </div>
          ))}

        </div>

      </section>

      {/* Events */}

      <section className="notice-section">

        <h2>Upcoming Events</h2>

        <div className="event-grid">

          {events.map((event, index) => (
            <div className="event-card" key={index}>

              <h3>{event.title}</h3>

              <p><strong>Date:</strong> {event.date}</p>

              <p><strong>Venue:</strong> {event.place}</p>

              <button>View Details</button>

            </div>
          ))}

        </div>

      </section>

      {/* Circulars */}

      <section className="notice-section">

        <h2>Circulars</h2>

        <div className="circular-grid">

          {circulars.map((item, index) => (
            <div className="circular-card" key={index}>

              📄 {item}

            </div>
          ))}

        </div>

      </section>

      {/* Downloads */}

      <section className="notice-section">

        <h2>Download PDFs</h2>

        <div className="download-grid">

          {downloads.map((pdf, index) => (
            <div className="download-card" key={index}>

              <span>📥 {pdf}</span>

              <button>Download</button>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Notice;