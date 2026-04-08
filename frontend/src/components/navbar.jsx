import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header style={{
      position: "sticky",
      top: 0,
      zIndex: 100,
      padding: "0 40px",
      height: "72px",
      display: "flex",
      alignItems: "center",
      backgroundColor: scrolled ? "rgba(245,240,232,0.92)" : "var(--cream)",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <nav style={{
        width: "100%",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        {/* Logo */}
        <Link to="/" style={{
          fontFamily: "var(--font-display)",
          fontSize: "26px",
          fontWeight: "700",
          color: "var(--charcoal)",
          letterSpacing: "1px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}>
          <span style={{
            width: "32px",
            height: "32px",
            backgroundColor: "var(--charcoal)",
            borderRadius: "8px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}>
            <span style={{ color: "var(--gold)", fontSize: "16px", fontWeight: "700" }}>S</span>
          </span>
          SAYMO
        </Link>

        {/* Center links */}
        <div style={{ display: "flex", gap: "36px", alignItems: "center" }}>
          <Link to="/" style={navLink}>Home</Link>
          <a href="#properties" style={navLink}>Properties</a>
          {user && (
            <Link to="/bookings" style={navLink}>My Bookings</Link>
          )}
        </div>

        {/* Auth buttons */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {user ? (
            <>
              <span style={{
                fontSize: "14px",
                color: "var(--text-secondary)",
                fontWeight: "500",
              }}>
                {user.username}
              </span>
              <button onClick={handleLogout} style={logoutBtn}>
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/auth" style={loginBtn}>Sign in</Link>
              <Link to="/auth" style={signupBtn}>Get started</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

const navLink = {
  fontFamily: "var(--font-body)",
  fontSize: "14px",
  fontWeight: "500",
  color: "var(--text-secondary)",
  textDecoration: "none",
  letterSpacing: "0.3px",
  transition: "color 0.2s",
};

const loginBtn = {
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "500",
  color: "var(--text-primary)",
  padding: "10px 18px",
  borderRadius: "var(--radius-md)",
  transition: "background 0.2s",
};

const signupBtn = {
  textDecoration: "none",
  fontSize: "14px",
  fontWeight: "600",
  color: "var(--cream)",
  backgroundColor: "var(--charcoal)",
  padding: "10px 20px",
  borderRadius: "var(--radius-md)",
  letterSpacing: "0.2px",
  transition: "background 0.2s, transform 0.15s",
};

const logoutBtn = {
  fontSize: "14px",
  fontWeight: "500",
  color: "var(--text-secondary)",
  backgroundColor: "transparent",
  border: "1px solid var(--border-dark)",
  padding: "8px 16px",
  borderRadius: "var(--radius-md)",
  cursor: "pointer",
  transition: "all 0.2s",
};

export default Navbar;
