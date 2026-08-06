import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "#111",
        padding: "18px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: "#a855f7" }}>GEC</h2>

      <div
        style={{
          display: "flex",
          gap: "30px",
        }}
      >
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        <Link to="/about" style={{ color: "white", textDecoration: "none" }}>
          About
        </Link>

        <Link to="/courses" style={{ color: "white", textDecoration: "none" }}>
          Courses
        </Link>

        <Link to="/notice" style={{ color: "white", textDecoration: "none" }}>
          Notice
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;