function About() {

  const styles = {
    container: {
      padding: "40px",
      background: "#f4f8fb",
      minHeight: "100vh",
    },
    banner: {
      background: "linear-gradient(135deg,#0d6efd,#4facfe)",
      color: "white",
      padding: "40px",
      textAlign: "center",
      borderRadius: "15px",
      marginBottom: "30px",
    },
    card: {
      background: "white",
      padding: "20px",
      borderRadius: "15px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      marginBottom: "20px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
      gap: "15px",
      marginTop: "15px",
    },
    box: {
      background: "#0d6efd",
      color: "white",
      padding: "15px",
      borderRadius: "10px",
      textAlign: "center",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.banner}>
        <h1>About Our College</h1>
        <p>Empowering Students, Building Futures</p>
      </div>

      <div style={styles.card}>
        <h2>📖 College History</h2>
        <p>
          Established in 2005, our college provides quality education and modern
          facilities to students.
        </p>
      </div>

      <div style={styles.card}>
        <h2>🏢 Departments</h2>
        <div style={styles.grid}>
          <div style={styles.box}>Computer Science</div>
          <div style={styles.box}>Mechanical</div>
          <div style={styles.box}>Civil</div>
          <div style={styles.box}>Electrical</div>
          <div style={styles.box}>MBA</div>
          <div style={styles.box}>Electronics</div>
        </div>
      </div>

      <div style={styles.card}>
        <h2>🏫 Infrastructure</h2>
        <div style={styles.grid}>
          <div style={styles.box}>💻 Computer Labs</div>
          <div style={styles.box}>📚 Library</div>
          <div style={styles.box}>🏀 Sports Complex</div>
          <div style={styles.box}>🏠 Hostel</div>
          <div style={styles.box}>🍽 Cafeteria</div>
          <div style={styles.box}>📶 Wi-Fi Campus</div>
        </div>
      </div>
    </div>
  );
}

export default About;