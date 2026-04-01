import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/navbar";

function PropertyDetails() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);

  useEffect(() => {
    api.get(`properties/${id}/`)
      .then((res) => setProperty(res.data))
      .catch((err) => console.error("Erreur détail logement :", err));
  }, [id]);

  if (!property) {
    return <p style={{ padding: "40px" }}>Chargement...</p>;
  }

  return (
    <div style={{ backgroundColor: "#f9fafb", minHeight: "100vh" }}>
      <Navbar />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "40px",
        }}
      >
        <h1 style={{ marginBottom: "24px" }}>{property.title}</h1>

        <img
          src={property.image}
          alt={property.title}
          style={{
            width: "100%",
            maxHeight: "500px",
            objectFit: "cover",
            borderRadius: "24px",
            marginBottom: "24px",
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "32px",
          }}
        >
          <div>
            <h2>
              {property.city}, {property.country}
            </h2>
            <p>{property.description}</p>

            <div style={{ marginTop: "24px", color: "#374151" }}>
              <p><strong>Adresse :</strong> {property.address}</p>
              <p><strong>Chambres :</strong> {property.bedrooms}</p>
              <p><strong>Salles de bain :</strong> {property.bathrooms}</p>
              <p><strong>Voyageurs :</strong> {property.guests}</p>
              <p><strong>Hôte :</strong> {property.host_username}</p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#fff",
              padding: "24px",
              borderRadius: "20px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
              height: "fit-content",
            }}
          >
            <h3 style={{ marginTop: 0 }}>
              {property.price_per_night} MAD <span style={{ fontWeight: 400 }}>/ nuit</span>
            </h3>

            <button
              style={{
                width: "100%",
                padding: "14px",
                border: "none",
                borderRadius: "14px",
                backgroundColor: "#111827",
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
                marginTop: "16px",
              }}
            >
              Réserver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;