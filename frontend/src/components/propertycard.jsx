import { Link } from "react-router-dom";

function PropertyCard({ property }) {
  return (
    <Link
      to={`/properties/${property.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div
        style={{
          backgroundColor: "#fff",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
        }}
      >
        <img
          src={property.image}
          alt={property.title}
          style={{
            width: "100%",
            height: "250px",
            objectFit: "cover",
            display: "block",
          }}
        />

        <div style={{ padding: "18px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: "10px",
            }}
          >
            <h3
              style={{
                margin: 0,
                fontSize: "20px",
                fontWeight: "700",
              }}
            >
              {property.city}, {property.country}
            </h3>

            <span style={{ fontWeight: "700" }}>★ 4.9</span>
          </div>

          <p style={{ margin: "0 0 8px 0", color: "#666" }}>{property.title}</p>

          <p style={{ margin: "0 0 12px 0", color: "#666", fontSize: "14px" }}>
            {property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
          </p>

          <p style={{ margin: 0, fontSize: "18px" }}>
            <strong>{property.price_per_night} MAD</strong> / night
          </p>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;