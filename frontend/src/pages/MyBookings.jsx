import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/navbar";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext";

function MyBookings() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) { navigate("/auth"); return; }
    if (user) {
      api.get("bookings/me/")
        .then((res) => setBookings(res.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user, authLoading, navigate]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    setCancelling(id);
    try {
      await api.delete(`bookings/${id}/cancel/`);
      setBookings((prev) => prev.map((b) => b.id === id ? { ...b, status: "cancelled" } : b));
    } catch (err) {
      console.error(err);
    } finally {
      setCancelling(null);
    }
  };

  const active = bookings.filter((b) => b.status !== "cancelled");
  const cancelled = bookings.filter((b) => b.status === "cancelled");

  return (
    <div style={{ backgroundColor: "var(--cream)", minHeight: "100vh" }}>
      <Navbar />

      <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "52px 40px 80px" }}>
        {/* Header */}
        <div style={{ marginBottom: "48px" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "46px", fontWeight: "600", lineHeight: 1.1, marginBottom: "12px" }}>
            My Bookings
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "16px" }}>
            All your reservations in one place.
          </p>
        </div>

        {loading ? (
          <LoadingState />
        ) : bookings.length === 0 ? (
          <EmptyState navigate={navigate} />
        ) : (
          <>
            {active.length > 0 && (
              <section style={{ marginBottom: "48px" }}>
                <SectionHeader>Active reservations</SectionHeader>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {active.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} onCancel={handleCancel} cancelling={cancelling} navigate={navigate} />
                  ))}
                </div>
              </section>
            )}

            {cancelled.length > 0 && (
              <section>
                <SectionHeader>Cancelled</SectionHeader>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", opacity: 0.65 }}>
                  {cancelled.map((booking) => (
                    <BookingCard key={booking.id} booking={booking} onCancel={null} cancelling={cancelling} navigate={navigate} />
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}

function BookingCard({ booking, onCancel, cancelling, navigate }) {
  const nights = Math.round((new Date(booking.check_out) - new Date(booking.check_in)) / 86400000);
  const isCancelled = booking.status === "cancelled";
  const isPending = booking.status === "pending";

  const statusColors = {
    confirmed: { bg: "#F0FDF4", text: "#16A34A", border: "#BBF7D0" },
    pending:   { bg: "#FFFBEB", text: "#D97706", border: "#FDE68A" },
    cancelled: { bg: "#F9FAFB", text: "#9CA3AF", border: "#E5E7EB" },
  };
  const sc = statusColors[booking.status] || statusColors.confirmed;

  return (
    <div style={{
      backgroundColor: "var(--white)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: "180px 1fr",
      boxShadow: "var(--shadow-sm)",
    }}>
      {/* Image */}
      <div
        style={{ cursor: "pointer", overflow: "hidden" }}
        onClick={() => navigate(`/properties/${booking.property}`)}
      >
        {booking.property_image ? (
          <img
            src={booking.property_image}
            alt={booking.property_title}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", minHeight: "160px" }}
          />
        ) : (
          <div style={{ width: "100%", height: "100%", minHeight: "160px", backgroundColor: "var(--cream-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px" }}>
            🏠
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "8px" }}>
            <h3
              style={{ fontFamily: "var(--font-display)", fontSize: "20px", fontWeight: "600", cursor: "pointer", lineHeight: 1.3 }}
              onClick={() => navigate(`/properties/${booking.property}`)}
            >
              {booking.property_title}
            </h3>
            <span style={{
              fontSize: "12px",
              fontWeight: "600",
              padding: "4px 12px",
              borderRadius: "20px",
              backgroundColor: sc.bg,
              color: sc.text,
              border: `1px solid ${sc.border}`,
              letterSpacing: "0.3px",
              textTransform: "capitalize",
              whiteSpace: "nowrap",
              marginLeft: "12px",
            }}>
              {booking.status}
            </span>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginBottom: "16px" }}>
            {booking.property_city}, {booking.property_country}
          </p>

          <div style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            <InfoChip label="Check-in" value={formatDate(booking.check_in)} />
            <InfoChip label="Check-out" value={formatDate(booking.check_out)} />
            <InfoChip label="Duration" value={`${nights} night${nights !== 1 ? "s" : ""}`} />
            <InfoChip label="Guests" value={`${booking.guests_count} guest${booking.guests_count !== 1 ? "s" : ""}`} />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", paddingTop: "16px", borderTop: "1px solid var(--border)" }}>
          <div>
            <span style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: "700" }}>
              {parseFloat(booking.total_price).toLocaleString()} MAD
            </span>
            <span style={{ color: "var(--text-muted)", fontSize: "13px", marginLeft: "6px" }}>total</span>
          </div>

          {onCancel && !isCancelled && (
            <button
              onClick={() => onCancel(booking.id)}
              disabled={cancelling === booking.id}
              style={{
                padding: "9px 20px",
                border: "1px solid #FECACA",
                borderRadius: "var(--radius-md)",
                backgroundColor: "transparent",
                color: "#DC2626",
                fontSize: "13px",
                fontWeight: "600",
                cursor: cancelling === booking.id ? "not-allowed" : "pointer",
                fontFamily: "var(--font-body)",
                opacity: cancelling === booking.id ? 0.6 : 1,
              }}
            >
              {cancelling === booking.id ? "Cancelling…" : "Cancel booking"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function InfoChip({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: "11px", fontWeight: "700", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.6px", marginBottom: "3px" }}>{label}</div>
      <div style={{ fontSize: "14px", fontWeight: "600", color: "var(--text-primary)" }}>{value}</div>
    </div>
  );
}

function SectionHeader({ children }) {
  return (
    <h2 style={{ fontFamily: "var(--font-display)", fontSize: "22px", fontWeight: "600", marginBottom: "20px", color: "var(--text-secondary)" }}>
      {children}
    </h2>
  );
}

function EmptyState({ navigate }) {
  return (
    <div style={{ textAlign: "center", padding: "80px 0" }}>
      <div style={{ fontSize: "56px", marginBottom: "20px" }}>🏠</div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: "600", marginBottom: "12px" }}>No bookings yet</h2>
      <p style={{ color: "var(--text-secondary)", marginBottom: "32px", fontSize: "16px" }}>Explore our properties and book your perfect stay.</p>
      <button
        onClick={() => navigate("/")}
        style={{
          padding: "14px 32px", border: "none",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--charcoal)", color: "var(--cream)",
          fontWeight: "600", cursor: "pointer", fontFamily: "var(--font-body)",
          fontSize: "15px",
        }}
      >
        Explore properties
      </button>
    </div>
  );
}

function LoadingState() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      {[1, 2, 3].map((i) => (
        <div key={i} style={{
          height: "180px",
          borderRadius: "var(--radius-xl)",
          backgroundColor: "var(--cream-dark)",
          animation: "pulse 1.5s ease-in-out infinite",
        }} />
      ))}
      <style>{`@keyframes pulse { 0%,100% { opacity:1 } 50% { opacity:0.5 } }`}</style>
    </div>
  );
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

export default MyBookings;
