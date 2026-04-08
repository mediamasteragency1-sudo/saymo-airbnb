import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer style={{
      backgroundColor: "var(--charcoal)",
      color: "var(--cream)",
      padding: "60px 80px 36px",
    }}>
      <div style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr",
        gap: "48px",
        marginBottom: "48px",
      }}>
        {/* Brand */}
        <div>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: "28px",
            fontWeight: "700",
            letterSpacing: "1px",
            marginBottom: "16px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}>
            <div style={{
              width: "34px", height: "34px",
              backgroundColor: "var(--gold)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ color: "var(--charcoal)", fontSize: "17px", fontWeight: "700" }}>S</span>
            </div>
            SAYMO
          </div>
          <p style={{
            color: "rgba(245,240,232,0.55)",
            fontSize: "14px",
            lineHeight: 1.8,
            maxWidth: "300px",
          }}>
            Premium property rentals curated for unforgettable stays. Discover homes that inspire.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>
            Navigate
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[["Home", "/"], ["Properties", "/#properties"], ["My Bookings", "/bookings"]].map(([label, href]) => (
              <Link key={label} to={href} style={{ color: "rgba(245,240,232,0.65)", fontSize: "14px", textDecoration: "none", transition: "color 0.2s" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>

        {/* Account */}
        <div>
          <h4 style={{ fontSize: "13px", fontWeight: "700", letterSpacing: "0.8px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "20px" }}>
            Account
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[["Sign in", "/auth"], ["Register", "/auth"]].map(([label, href]) => (
              <Link key={label} to={href} style={{ color: "rgba(245,240,232,0.65)", fontSize: "14px", textDecoration: "none" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: "1px solid rgba(245,240,232,0.10)",
        paddingTop: "24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}>
        <p style={{ color: "rgba(245,240,232,0.35)", fontSize: "13px" }}>
          © {new Date().getFullYear()} SAYMO. All rights reserved.
        </p>
        <p style={{ color: "rgba(245,240,232,0.35)", fontSize: "13px" }}>
          Built with care in Morocco.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
