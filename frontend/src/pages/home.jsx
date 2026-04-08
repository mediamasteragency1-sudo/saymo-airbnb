import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/navbar";
import PropertyCard from "../components/propertycard";
import Footer from "../components/Footer";

function Home() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const fetchProperties = async (filters = {}) => {
    setLoading(true);
    try {
      const params = {};
      if (filters.city) params.city = filters.city;
      if (filters.country) params.country = filters.country;
      if (filters.maxPrice) params.max_price = filters.maxPrice;
      const res = await api.get("properties/", { params });
      setProperties(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchProperties({ city, country, maxPrice });
  };

  return (
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ padding: "0 40px 80px", width: "100%", boxSizing: "border-box" }}>

        {/* ── Hero ── */}
        <section style={{
          position: "relative",
          borderRadius: "var(--radius-xl)",
          overflow: "hidden",
          minHeight: "640px",
          backgroundImage: "url('https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=85')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "flex-start",
          padding: "52px 56px",
          marginTop: "24px",
        }}>
          {/* Overlay */}
          <div style={{
            position: "absolute", inset: 0,
            background: "linear-gradient(135deg, rgba(26,24,20,0.52) 0%, rgba(26,24,20,0.12) 60%, rgba(26,24,20,0.06) 100%)",
          }} />

          {/* Text */}
          <div style={{ maxWidth: "520px", color: "#fff", position: "relative", zIndex: 2, marginTop: "20px" }}>
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "rgba(201,169,110,0.20)",
              border: "1px solid rgba(201,169,110,0.40)",
              borderRadius: "20px",
              padding: "6px 16px",
              marginBottom: "24px",
            }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--gold)", display: "inline-block" }} />
              <span style={{ fontSize: "13px", fontWeight: "600", color: "var(--gold-light)", letterSpacing: "0.4px" }}>Premium Properties</span>
            </div>

            <h1 style={{
              fontFamily: "var(--font-display)",
              fontSize: "62px",
              fontWeight: "600",
              lineHeight: 1.05,
              letterSpacing: "-1.5px",
              margin: "0 0 20px",
              color: "white",
            }}>
              Find where<br />
              <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>you belong.</em>
            </h1>

            <p style={{ fontSize: "18px", lineHeight: 1.65, color: "rgba(255,255,255,0.82)", marginBottom: "0" }}>
              Handpicked homes for unforgettable stays — from tranquil riads to beachfront villas.
            </p>
          </div>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            style={{
              position: "absolute",
              bottom: "36px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "calc(100% - 80px)",
              maxWidth: "1100px",
              backgroundColor: "var(--white)",
              borderRadius: "var(--radius-xl)",
              padding: "18px 18px 18px 24px",
              zIndex: 3,
              boxShadow: "0 24px 60px rgba(26,24,20,0.18)",
              display: "flex",
              gap: "0",
              alignItems: "stretch",
            }}
          >
            <SearchField
              label="City"
              value={city}
              onChange={setCity}
              placeholder="Marrakech, Casablanca…"
              borderRight
            />
            <SearchField
              label="Country"
              value={country}
              onChange={setCountry}
              placeholder="Morocco, France…"
              borderRight
            />
            <SearchField
              label="Max price / night"
              value={maxPrice}
              onChange={setMaxPrice}
              placeholder="1 000 MAD"
              type="number"
            />
            <button type="submit" style={{
              minWidth: "160px",
              border: "none",
              backgroundColor: "var(--charcoal)",
              color: "var(--cream)",
              borderRadius: "var(--radius-lg)",
              fontSize: "15px",
              fontWeight: "700",
              cursor: "pointer",
              padding: "0 28px",
              fontFamily: "var(--font-body)",
              letterSpacing: "0.3px",
              marginLeft: "12px",
              transition: "opacity 0.2s",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              justifyContent: "center",
            }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              Search
            </button>
          </form>
        </section>

        {/* ── Stats ── */}
        <section style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.4fr 1fr",
          gap: "16px",
          marginTop: "16px",
        }}>
          <StatCard
            value="10 M+"
            label="Happy guests"
            style={{ backgroundColor: "var(--cream-dark)", border: "1px solid var(--border)" }}
          />
          <StatCard
            value="12 k+"
            label="Curated properties"
            image="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=80"
            dark
          />
          <StatCard
            value="8+"
            label="Years of excellence"
            style={{ backgroundColor: "var(--charcoal)" }}
            valueDark
            labelDark
          />
        </section>

        {/* ── Properties ── */}
        <section id="properties" style={{ marginTop: "72px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "32px", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "44px", fontWeight: "600", letterSpacing: "-1px", marginBottom: "10px" }}>
                Featured Properties
              </h2>
              <p style={{ color: "var(--text-secondary)", fontSize: "16px" }}>
                Premium homes selected for modern living and unforgettable stays.
              </p>
            </div>
            <div style={{ fontSize: "14px", color: "var(--text-muted)", fontWeight: "500" }}>
              {!loading && `${properties.length} properties found`}
            </div>
          </div>

          {loading ? (
            <PropertySkeleton />
          ) : properties.length === 0 ? (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--text-secondary)" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "24px", marginBottom: "10px" }}>No properties found</h3>
              <p>Try adjusting your search filters.</p>
            </div>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "24px",
            }}>
              {properties.map((p) => <PropertyCard key={p.id} property={p} />)}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

function SearchField({ label, value, onChange, placeholder, type = "text", borderRight }) {
  return (
    <div style={{
      flex: 1,
      minWidth: "180px",
      padding: "6px 20px",
      borderRight: borderRight ? "1px solid var(--border)" : "none",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}>
      <span style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: "5px" }}>
        {label}
      </span>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          border: "none",
          outline: "none",
          fontSize: "16px",
          fontWeight: "500",
          color: "var(--text-primary)",
          background: "transparent",
          fontFamily: "var(--font-body)",
          width: "100%",
        }}
      />
    </div>
  );
}

function StatCard({ value, label, image, dark, style, valueDark, labelDark }) {
  return (
    <div style={{
      position: "relative",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      minHeight: "160px",
      padding: "32px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      backgroundImage: image ? `url(${image})` : undefined,
      backgroundSize: "cover",
      backgroundPosition: "center",
      ...style,
    }}>
      {image && <div style={{ position: "absolute", inset: 0, background: "rgba(26,24,20,0.35)" }} />}
      <div style={{ position: "relative", zIndex: 2 }}>
        <div style={{
          fontFamily: "var(--font-display)",
          fontSize: "52px",
          fontWeight: "700",
          letterSpacing: "-2px",
          color: (dark || image) ? "#fff" : valueDark ? "#fff" : "var(--text-primary)",
          lineHeight: 1,
          marginBottom: "8px",
        }}>
          {value}
        </div>
        <div style={{
          fontSize: "16px",
          color: (dark || image) ? "rgba(255,255,255,0.78)" : labelDark ? "rgba(245,240,232,0.65)" : "var(--text-secondary)",
        }}>
          {label}
        </div>
      </div>
    </div>
  );
}

function PropertySkeleton() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "24px" }}>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} style={{ borderRadius: "var(--radius-xl)", overflow: "hidden", backgroundColor: "var(--white)", border: "1px solid var(--border)" }}>
          <div style={{ height: "240px", backgroundColor: "var(--cream-dark)", animation: "pulse 1.5s ease-in-out infinite" }} />
          <div style={{ padding: "20px" }}>
            <div style={{ height: "18px", borderRadius: "4px", backgroundColor: "var(--cream-dark)", marginBottom: "10px", width: "70%", animation: "pulse 1.5s ease-in-out infinite" }} />
            <div style={{ height: "14px", borderRadius: "4px", backgroundColor: "var(--cream-dark)", width: "50%", animation: "pulse 1.5s ease-in-out infinite" }} />
          </div>
          <style>{`@keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.5 } }`}</style>
        </div>
      ))}
    </div>
  );
}

export default Home;
