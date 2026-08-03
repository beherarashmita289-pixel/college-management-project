function Courses() {
  const styles = {
    container: {
      padding: "40px",
      background: "#f4f8fb",
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif",
    },

    heading: {
      textAlign: "center",
      color: "#0d47a1",
      fontSize: "40px",
      marginBottom: "10px",
    },

    subtitle: {
      textAlign: "center",
      color: "#555",
      marginBottom: "40px",
    },

    section: {
      marginBottom: "40px",
    },

    sectionTitle: {
      color: "#1565c0",
      marginBottom: "20px",
      borderLeft: "5px solid #1565c0",
      paddingLeft: "10px",
    },

    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
      gap: "20px",
    },

    card: {
      background: "#fff",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    },

    courseName: {
      color: "#0d47a1",
      marginBottom: "10px",
    },

    fee: {
      color: "green",
      fontWeight: "bold",
    },
  };

  const ugCourses = [
    {
      name: "B.Tech Computer Science & Engineering",
      duration: "4 Years",
      eligibility: "10+2 with Physics, Chemistry & Mathematics",
      fees: "₹80,000 / Year",
    },
    {
      name: "B.Tech Civil Engineering",
      duration: "4 Years",
      eligibility: "10+2 with PCM",
      fees: "₹75,000 / Year",
    },
    {
      name: "B.Tech Mechanical Engineering",
      duration: "4 Years",
      eligibility: "10+2 with PCM",
      fees: "₹75,000 / Year",
    },
    {
      name: "B.Tech Electrical Engineering",
      duration: "4 Years",
      eligibility: "10+2 with PCM",
      fees: "₹78,000 / Year",
    },
  ];

  const pgCourses = [
    {
      name: "MBA",
      duration: "2 Years",
      eligibility: "Graduation",
      fees: "₹1,20,000 / Year",
    },
    {
      name: "M.Tech",
      duration: "2 Years",
      eligibility: "B.Tech / B.E.",
      fees: "₹90,000 / Year",
    },
  ];

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>Courses Offered</h1>

      <p style={styles.subtitle}>
        Explore our Undergraduate and Postgraduate Programs.
      </p>

      <div style={styles.section}>

        <h2 style={styles.sectionTitle}>🎓 Undergraduate (UG)</h2>

        <div style={styles.grid}>
          {ugCourses.map((course, index) => (
            <div key={index} style={styles.card}>
              <h3 style={styles.courseName}>{course.name}</h3>
              <p><b>Duration:</b> {course.duration}</p>
              <p><b>Eligibility:</b> {course.eligibility}</p>
              <p style={styles.fee}>Fees: {course.fees}</p>
            </div>
          ))}
        </div>

      </div>

      <div style={styles.section}>

        <h2 style={styles.sectionTitle}>🎓 Postgraduate (PG)</h2>

        <div style={styles.grid}>
          {pgCourses.map((course, index) => (
            <div key={index} style={styles.card}>
              <h3 style={styles.courseName}>{course.name}</h3>
              <p><b>Duration:</b> {course.duration}</p>
              <p><b>Eligibility:</b> {course.eligibility}</p>
              <p style={styles.fee}>Fees: {course.fees}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  );
}

export default Courses;