import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [property, setProperty] = useState(null);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingError, setBookingError] = useState("");

  useEffect(() => {
    api.get(`properties/${id}/`)
      .then((res) => setProperty(res.data))
      .catch(() => navigate("/"));
  }, [id, navigate]);

  const nights = checkIn && checkOut
    ? Math.max(0, Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000))
    : 0;

  const total = nights > 0 && property
    ? (parseFloat(property.price_per_night) * nights).toFixed(2)
    : null;

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) { navigate("/auth"); return; }
    setBookingError("");
    setBookingLoading(true);
    try {
      await api.post("bookings/", {
        property: property.id,
        check_in: checkIn,
        check_out: checkOut,
        guests_count: guests,
      });
      setBookingSuccess(true);
    } catch (err) {
      const data = err.response?.data;
      setBookingError(data?.non_field_errors?.[0] || "Booking failed. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (!property) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", backgroundColor: "var(--cream)" }}>
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ maxWidth: "1280px", margin: "0 auto", padding: "40px 40px 80px" }}>
        {/* Breadcrumb */}
        <div style={{ fontSize: "13px", color: "var(--text-muted)", marginBottom: "24px", display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ cursor: "pointer", color: "var(--text-secondary)" }} onClick={() => navigate("/")}>Home</span>
          <span>›</span>
          <span>{property.city}</span>
          <span>›</span>
          <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>{property.title}</span>
        </div>

        {/* Title row */}
        <div style={{ marginBottom: "28px" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "42px", fontWeight: "600", marginBottom: "12px", lineHeight: 1.2 }}>
            {property.title}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "15px", fontWeight: "600" }}>
              <span style={{ color: "var(--gold)" }}>★</span> 4.9
            </span>
            <Separator />
            <span style={{ color: "var(--text-secondary)", fontSize: "15px" }}>{property.city}, {property.country}</span>
            <Separator />
            <span style={{ color: "var(--text-secondary)", fontSize: "15px" }}>{property.address}</span>
          </div>
        </div>

        {/* Hero image */}
        <div style={{
          borderRadius: "var(--radius-xl)",
          overflow: "hidden",
          marginBottom: "40px",
          height: "520px",
          position: "relative",
        }}>
          <img
            src={property.image}
            alt={property.title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
          {/* Host badge */}
          <div style={{
            position: "absolute",
            bottom: "24px",
            left: "24px",
            backgroundColor: "rgba(26,24,20,0.72)",
            backdropFilter: "blur(12px)",
            borderRadius: "var(--radius-md)",
            padding: "12px 18px",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}>
            <div style={{
              width: "36px", height: "36px",
              borderRadius: "50%",
              backgroundColor: "var(--gold)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: "15px", fontWeight: "700", color: "var(--charcoal)",
            }}>
              {property.host_username[0].toUpperCase()}
            </div>
            <div>
              <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "11px", letterSpacing: "0.5px", textTransform: "uppercase" }}>Hosted by</div>
              <div style={{ color: "white", fontWeight: "600", fontSize: "14px" }}>{property.host_username}</div>
            </div>
          </div>
        </div>

        {/* Content grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 400px", gap: "48px", alignItems: "start" }}>
          {/* Left */}
          <div>
            {/* Stats pills */}
            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "36px" }}>
              {[
                { icon: "🛏", label: `${property.bedrooms} bedroom${property.bedrooms !== 1 ? "s" : ""}` },
                { icon: "🚿", label: `${property.bathrooms} bathroom${property.bathrooms !== 1 ? "s" : ""}` },
                { icon: "👤", label: `${property.guests} guest${property.guests !== 1 ? "s" : ""}` },
              ].map((stat) => (
                <div key={stat.label} style={{
                  display: "flex", alignItems: "center", gap: "8px",
                  padding: "10px 18px",
                  backgroundColor: "var(--white)",
                  border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)",
                  fontSize: "14px", fontWeight: "500", color: "var(--text-primary)",
                  boxShadow: "var(--shadow-sm)",
                }}>
                  <span>{stat.icon}</span> {stat.label}
                </div>
              ))}
            </div>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "var(--border)", marginBottom: "36px" }} />

            {/* Description */}
            <div style={{ marginBottom: "36px" }}>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: "600", marginBottom: "16px" }}>
                About this property
              </h2>
              <p style={{ color: "var(--text-secondary)", lineHeight: 1.8, fontSize: "15px" }}>
                {property.description}
              </p>
            </div>

            {/* Divider */}
            <div style={{ height: "1px", backgroundColor: "var(--border)", marginBottom: "36px" }} />

            {/* Location */}
            <div>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "24px", fontWeight: "600", marginBottom: "16px" }}>
                Location
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <DetailRow label="Address" value={property.address} />
                <DetailRow label="City" value={property.city} />
                <DetailRow label="Country" value={property.country} />
              </div>
            </div>
          </div>

          {/* Right — Booking widget */}
          <div style={{ position: "sticky", top: "100px" }}>
            <div style={{
              backgroundColor: "var(--white)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-xl)",
              padding: "32px",
              boxShadow: "var(--shadow-lg)",
            }}>
              {bookingSuccess ? (
                <BookingSuccess onClose={() => { setBookingSuccess(false); navigate("/bookings"); }} />
              ) : (
                <>
                  <div style={{ marginBottom: "24px" }}>
                    <span style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: "700" }}>
                      {parseFloat(property.price_per_night).toLocaleString()} MAD
                    </span>
                    <span style={{ color: "var(--text-muted)", fontSize: "15px", marginLeft: "6px" }}>/ night</span>
                  </div>

                  {bookingError && (
                    <div style={{
                      padding: "12px 16px",
                      backgroundColor: "#FEF2F2",
                      border: "1px solid #FECACA",
                      borderRadius: "var(--radius-sm)",
                      color: "#DC2626",
                      fontSize: "13px",
                      marginBottom: "20px",
                    }}>
                      {bookingError}
                    </div>
                  )}

                  <form onSubmit={handleBook}>
                    {/* Date grid */}
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "0",
                      border: "1.5px solid var(--border-dark)",
                      borderRadius: "var(--radius-md)",
                      overflow: "hidden",
                      marginBottom: "12px",
                    }}>
                      <div style={{ padding: "14px 16px", borderRight: "1px solid var(--border)" }}>
                        <label style={dateLabel}>Check-in</label>
                        <input
                          type="date"
                          value={checkIn}
                          min={today}
                          onChange={(e) => { setCheckIn(e.target.value); if (checkOut && e.target.value >= checkOut) setCheckOut(""); }}
                          required
                          style={dateInput}
                        />
                      </div>
                      <div style={{ padding: "14px 16px" }}>
                        <label style={dateLabel}>Check-out</label>
                        <input
                          type="date"
                          value={checkOut}
                          min={checkIn || today}
                          onChange={(e) => setCheckOut(e.target.value)}
                          required
                          style={dateInput}
                        />
                      </div>
                    </div>

                    {/* Guests */}
                    <div style={{
                      border: "1.5px solid var(--border-dark)",
                      borderRadius: "var(--radius-md)",
                      padding: "14px 16px",
                      marginBottom: "20px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}>
                      <div>
                        <div style={dateLabel}>Guests</div>
                        <div style={{ fontSize: "15px", fontWeight: "500", color: "var(--text-primary)" }}>{guests} guest{guests !== 1 ? "s" : ""}</div>
                      </div>
                      <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                        <button type="button" onClick={() => setGuests(Math.max(1, guests - 1))} style={counterBtn}>−</button>
                        <span style={{ width: "24px", textAlign: "center", fontWeight: "600" }}>{guests}</span>
                        <button type="button" onClick={() => setGuests(Math.min(property.guests, guests + 1))} style={counterBtn}>+</button>
                      </div>
                    </div>

                    {/* Price breakdown */}
                    {total && (
                      <div style={{
                        backgroundColor: "var(--cream)",
                        borderRadius: "var(--radius-md)",
                        padding: "16px",
                        marginBottom: "20px",
                      }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px", fontSize: "14px", color: "var(--text-secondary)" }}>
                          <span>{parseFloat(property.price_per_night).toLocaleString()} MAD × {nights} night{nights !== 1 ? "s" : ""}</span>
                          <span>{parseFloat(total).toLocaleString()} MAD</span>
                        </div>
                        <div style={{ height: "1px", backgroundColor: "var(--border)", margin: "12px 0" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "700", fontSize: "16px" }}>
                          <span>Total</span>
                          <span>{parseFloat(total).toLocaleString()} MAD</span>
                        </div>
                      </div>
                    )}

                    <button type="submit" disabled={bookingLoading} style={{
                      width: "100%",
                      padding: "16px",
                      border: "none",
                      borderRadius: "var(--radius-md)",
                      backgroundColor: "var(--charcoal)",
                      color: "var(--cream)",
                      fontSize: "16px",
                      fontWeight: "600",
                      cursor: bookingLoading ? "not-allowed" : "pointer",
                      fontFamily: "var(--font-body)",
                      letterSpacing: "0.3px",
                      opacity: bookingLoading ? 0.7 : 1,
                    }}>
                      {bookingLoading ? "Booking…" : user ? "Reserve now" : "Sign in to book"}
                    </button>

                    <p style={{ textAlign: "center", fontSize: "13px", color: "var(--text-muted)", marginTop: "12px" }}>
                      No charge until confirmation
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function BookingSuccess({ onClose }) {
  return (
    <div style={{ textAlign: "center", padding: "16px 0" }}>
      <div style={{
        width: "64px", height: "64px",
        backgroundColor: "var(--gold-pale)",
        border: "2px solid var(--gold)",
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 20px",
        fontSize: "28px",
      }}>✓</div>
      <h3 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: "600", marginBottom: "10px" }}>
        Booking confirmed!
      </h3>
      <p style={{ color: "var(--text-secondary)", fontSize: "14px", lineHeight: 1.6, marginBottom: "24px" }}>
        Your reservation has been placed. Check your bookings for details.
      </p>
      <button onClick={onClose} style={{
        padding: "12px 28px", border: "none",
        borderRadius: "var(--radius-md)",
        backgroundColor: "var(--charcoal)", color: "var(--cream)",
        fontWeight: "600", cursor: "pointer", fontFamily: "var(--font-body)",
        fontSize: "14px",
      }}>
        View my bookings
      </button>
    </div>
  );
}

function DetailRow({ label, value }) {
  return (
    <div style={{ display: "flex", gap: "16px", fontSize: "15px" }}>
      <span style={{ color: "var(--text-muted)", minWidth: "80px" }}>{label}</span>
      <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>{value}</span>
    </div>
  );
}

function Separator() {
  return <span style={{ width: "4px", height: "4px", borderRadius: "50%", backgroundColor: "var(--border-dark)", display: "inline-block" }} />;
}

function LoadingSpinner() {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{
        width: "40px", height: "40px",
        border: "3px solid var(--border)",
        borderTop: "3px solid var(--gold)",
        borderRadius: "50%",
        animation: "spin 1s linear infinite",
        margin: "0 auto 16px",
      }} />
      <p style={{ color: "var(--text-secondary)", fontFamily: "var(--font-body)" }}>Loading property…</p>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

const dateLabel = {
  display: "block",
  fontSize: "11px",
  fontWeight: "700",
  color: "var(--text-muted)",
  textTransform: "uppercase",
  letterSpacing: "0.6px",
  marginBottom: "4px",
};

const dateInput = {
  border: "none",
  outline: "none",
  fontSize: "15px",
  fontWeight: "500",
  color: "var(--text-primary)",
  backgroundColor: "transparent",
  width: "100%",
  fontFamily: "var(--font-body)",
};

const counterBtn = {
  width: "32px", height: "32px",
  border: "1px solid var(--border-dark)",
  borderRadius: "50%",
  backgroundColor: "transparent",
  fontSize: "18px",
  cursor: "pointer",
  display: "flex", alignItems: "center", justifyContent: "center",
  color: "var(--text-primary)",
  fontFamily: "var(--font-body)",
};

export default PropertyDetails;
