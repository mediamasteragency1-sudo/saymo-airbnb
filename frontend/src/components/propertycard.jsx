import { Link } from "react-router-dom";
import { useState } from "react";

function PropertyCard({ property }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={`/properties/${property.id}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          backgroundColor: "var(--white)",
          borderRadius: "var(--radius-xl)",
          overflow: "hidden",
          boxShadow: hovered ? "var(--shadow-lg)" : "var(--shadow-sm)",
          border: "1px solid var(--border)",
          transition: "box-shadow 0.3s ease, transform 0.25s ease",
          transform: hovered ? "translateY(-4px)" : "translateY(0)",
        }}
      >
        {/* Image */}
        <div style={{ position: "relative", overflow: "hidden", height: "240px" }}>
          <img
            src={property.image}
            alt={property.title}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              transition: "transform 0.5s ease",
              transform: hovered ? "scale(1.05)" : "scale(1)",
            }}
          />
          {/* Price tag */}
          <div style={{
            position: "absolute",
            bottom: "14px",
            left: "14px",
            backgroundColor: "rgba(26,24,20,0.78)",
            backdropFilter: "blur(8px)",
            borderRadius: "var(--radius-sm)",
            padding: "7px 14px",
            display: "flex",
            alignItems: "baseline",
            gap: "4px",
          }}>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "17px", fontWeight: "700", color: "var(--cream)" }}>
              {parseFloat(property.price_per_night).toLocaleString()}
            </span>
            <span style={{ fontSize: "12px", color: "rgba(245,240,232,0.65)" }}>MAD/night</span>
          </div>
          {/* Rating */}
          <div style={{
            position: "absolute",
            top: "14px",
            right: "14px",
            backgroundColor: "rgba(26,24,20,0.72)",
            backdropFilter: "blur(8px)",
            borderRadius: "20px",
            padding: "5px 10px",
            display: "flex",
            alignItems: "center",
            gap: "4px",
            fontSize: "13px",
            fontWeight: "600",
            color: "var(--cream)",
          }}>
            <span style={{ color: "var(--gold)" }}>★</span> 4.9
          </div>
        </div>

        {/* Info */}
        <div style={{ padding: "20px" }}>
          <div style={{ marginBottom: "6px" }}>
            <h3 style={{
              fontFamily: "var(--font-display)",
              fontSize: "18px",
              fontWeight: "600",
              color: "var(--text-primary)",
              lineHeight: 1.3,
              marginBottom: "4px",
            }}>
              {property.title}
            </h3>
            <p style={{ fontSize: "13px", color: "var(--text-muted)", fontWeight: "500" }}>
              {property.city}, {property.country}
            </p>
          </div>

          <div style={{
            height: "1px",
            backgroundColor: "var(--border)",
            margin: "14px 0",
          }} />

          <div style={{ display: "flex", gap: "16px", fontSize: "13px", color: "var(--text-secondary)" }}>
            <span>🛏 {property.bedrooms} bed</span>
            <span>🚿 {property.bathrooms} bath</span>
            <span>👤 {property.guests} guests</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;
