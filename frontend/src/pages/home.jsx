import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/navbar";
import PropertyCard from "../components/propertycard";

function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const fetchProperties = async (filters = {}) => {
    try {
      setLoading(true);

      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.country) params.country = filters.country;
      if (filters.maxPrice) params.max_price = filters.maxPrice;

      const res = await api.get("properties/", { params });
      setProperties(res.data);
    } catch (err) {
      console.error("Erreur chargement logements :", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleSearch = () => {
    fetchProperties({ city, country, maxPrice });
  };

  return (
    <div
      style={{
        backgroundColor: "#f7f7f5",
        minHeight: "100vh",
        color: "#111",
      }}
    >
      <Navbar />

      <main style={{ width: "100%", padding: "24px 40px 60px", boxSizing: "border-box" }}>
        <section
          style={{
            position: "relative",
            borderRadius: "36px",
            overflow: "hidden",
            minHeight: "620px",
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            display: "flex",
            alignItems: "flex-start",
            padding: "48px",
          }}
        >
          <div
            style={{
              maxWidth: "420px",
              color: "#fff",
              zIndex: 2,
            }}
          >
            <h1
              style={{
                fontSize: "58px",
                lineHeight: 1.05,
                margin: 0,
                fontWeight: "700",
                letterSpacing: "-2px",
              }}
            >
              Discover Your Perfect Property Today
            </h1>

            <p
              style={{
                marginTop: "20px",
                fontSize: "20px",
                lineHeight: 1.5,
                color: "rgba(255,255,255,0.92)",
              }}
            >
              Real estate properties for sale and rent with a premium modern experience.
            </p>
          </div>

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(90deg, rgba(0,0,0,0.28) 0%, rgba(0,0,0,0.08) 50%, rgba(0,0,0,0.06) 100%)",
            }}
          />

          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: "34px",
              transform: "translateX(-50%)",
              width: "calc(100% - 64px)",
              maxWidth: "1100px",
              backgroundColor: "#fff",
              borderRadius: "28px",
              padding: "20px",
              zIndex: 3,
              boxShadow: "0 20px 40px rgba(0,0,0,0.10)",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "14px",
                alignItems: "stretch",
                flexWrap: "wrap",
              }}
            >
              <div style={fieldWrap}>
                <span style={labelStyle}>Location</span>
                <input
                  type="text"
                  placeholder="New York City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div style={fieldWrap}>
                <span style={labelStyle}>Country</span>
                <input
                  type="text"
                  placeholder="Morocco"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <div style={fieldWrap}>
                <span style={labelStyle}>Price Range</span>
                <input
                  type="number"
                  placeholder="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  style={inputStyle}
                />
              </div>

              <button onClick={handleSearch} style={searchButtonStyle}>
                Search
              </button>
            </div>
          </div>
        </section>

        <section
          style={{
            marginTop: "18px",
            display: "grid",
            gridTemplateColumns: "1.1fr 1.2fr 1fr",
            gap: "18px",
          }}
        >
          <div style={statCardLight}>
            <h3 style={bigStatStyle}>10 M+</h3>
            <p style={statTextStyle}>Happy customers</p>
          </div>

          <div
            style={{
              ...statCardImage,
              backgroundImage:
                "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80')",
            }}
          >
            <div style={overlayLight} />
            <div style={{ position: "relative", zIndex: 2 }}>
              <h3 style={{ ...bigStatStyle, color: "#fff" }}>12 k+</h3>
              <p style={{ ...statTextStyle, color: "rgba(255,255,255,0.9)" }}>
                Elegant properties
              </p>
            </div>
          </div>

          <div style={statCardDark}>
            <h3 style={{ ...bigStatStyle, color: "#fff" }}>8+</h3>
            <p style={{ ...statTextStyle, color: "rgba(255,255,255,0.86)" }}>
              Years of service
            </p>
          </div>
        </section>

        <section id="properties" style={{ marginTop: "56px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: "20px",
              marginBottom: "24px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2
                style={{
                  margin: 0,
                  fontSize: "42px",
                  letterSpacing: "-1px",
                }}
              >
                Featured Properties
              </h2>
              <p style={{ marginTop: "10px", color: "#666", fontSize: "16px" }}>
                Premium homes selected for modern living and unforgettable stays.
              </p>
            </div>
          </div>

          {loading ? (
            <p>Chargement des logements...</p>
          ) : properties.length === 0 ? (
            <p>Aucun logement trouvé.</p>
          ) : (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "24px",
              }}
            >
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

const fieldWrap = {
  flex: 1,
  minWidth: "200px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  padding: "8px 16px",
  borderRight: "1px solid #ececec",
};

const labelStyle = {
  fontSize: "12px",
  color: "#888",
  marginBottom: "8px",
  fontWeight: "600",
};

const inputStyle = {
  border: "none",
  outline: "none",
  fontSize: "20px",
  fontWeight: "500",
  color: "#111",
  background: "transparent",
};

const searchButtonStyle = {
  minWidth: "150px",
  border: "none",
  backgroundColor: "#111",
  color: "#fff",
  borderRadius: "18px",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  padding: "0 24px",
};

const statCardLight = {
  backgroundColor: "#efefec",
  borderRadius: "28px",
  padding: "28px",
  minHeight: "150px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const statCardDark = {
  backgroundColor: "#111",
  borderRadius: "28px",
  padding: "28px",
  minHeight: "150px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const statCardImage = {
  position: "relative",
  borderRadius: "28px",
  overflow: "hidden",
  padding: "28px",
  minHeight: "150px",
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "end",
};

const overlayLight = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.18)",
};

const bigStatStyle = {
  margin: 0,
  fontSize: "54px",
  fontWeight: "700",
  letterSpacing: "-2px",
};

const statTextStyle = {
  margin: "8px 0 0 0",
  color: "#555",
  fontSize: "18px",
};

export default Home;