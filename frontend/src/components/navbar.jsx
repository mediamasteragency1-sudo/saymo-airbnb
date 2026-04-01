import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header
      style={{
        padding: "24px 40px 0",
        backgroundColor: "#f7f7f5",
      }}
    >
      <nav
        style={{
          width: "100%",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Link
          to="/"
          style={{
            textDecoration: "none",
            color: "#111",
            fontSize: "32px",
            fontWeight: "700",
            letterSpacing: "-1px",
          }}
        >
          SAYMO
        </Link>

        <div
          style={{
            display: "flex",
            gap: "32px",
            alignItems: "center",
          }}
        >
          <Link to="/" style={navLinkStyle}>Home</Link>
          <a href="#services" style={navLinkStyle}>Services</a>
          <a href="#properties" style={navLinkStyle}>Property</a>
          <a href="#contact" style={navLinkStyle}>Contact</a>
        </div>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Link to="/auth" style={loginStyle}>Login</Link>
          <Link to="/auth" style={signupStyle}>Sign Up</Link>
        </div>
      </nav>
    </header>
  );
}

const navLinkStyle = {
  textDecoration: "none",
  color: "#3a3a3a",
  fontSize: "15px",
  fontWeight: "500",
};

const loginStyle = {
  textDecoration: "none",
  color: "#111",
  fontSize: "15px",
  fontWeight: "600",
};

const signupStyle = {
  textDecoration: "none",
  backgroundColor: "#111",
  color: "#fff",
  padding: "12px 18px",
  borderRadius: "14px",
  fontSize: "14px",
  fontWeight: "600",
};

export default Navbar;