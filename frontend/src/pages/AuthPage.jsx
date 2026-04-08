import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import axios from "axios";

function AuthPage() {
  const [tab, setTab] = useState("login");
  const navigate = useNavigate();
  const { login } = useAuth();

  return (
    <div style={{
      minHeight: "100vh",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      backgroundColor: "var(--cream)",
    }}>
      {/* Left panel — visual */}
      <div style={{
        position: "relative",
        overflow: "hidden",
        backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "56px",
      }}>
        {/* Dark overlay */}
        <div style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(180deg, rgba(26,24,20,0.10) 0%, rgba(26,24,20,0.70) 100%)",
        }} />
        {/* Content */}
        <div style={{ position: "relative", zIndex: 2 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginBottom: "24px",
          }}>
            <div style={{
              width: "32px", height: "32px",
              backgroundColor: "var(--gold)",
              borderRadius: "8px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ color: "var(--charcoal)", fontSize: "16px", fontWeight: "700" }}>S</span>
            </div>
            <span style={{ color: "white", fontSize: "20px", fontWeight: "700", fontFamily: "var(--font-display)", letterSpacing: "1px" }}>SAYMO</span>
          </div>
          <h2 style={{
            fontFamily: "var(--font-display)",
            fontSize: "42px",
            fontWeight: "600",
            color: "white",
            lineHeight: 1.2,
            marginBottom: "16px",
          }}>
            Find your perfect place to stay
          </h2>
          <p style={{ color: "rgba(255,255,255,0.78)", fontSize: "16px", lineHeight: 1.6 }}>
            Thousands of unique homes curated for unforgettable experiences.
          </p>
          {/* Stats row */}
          <div style={{ display: "flex", gap: "32px", marginTop: "32px" }}>
            {[["12k+", "Properties"], ["10M+", "Happy guests"], ["8+", "Years"]].map(([num, label]) => (
              <div key={label}>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "28px", fontWeight: "700", color: "var(--gold)" }}>{num}</div>
                <div style={{ color: "rgba(255,255,255,0.65)", fontSize: "13px", marginTop: "2px" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 72px",
      }}>
        <div style={{ width: "100%", maxWidth: "420px" }}>
          {/* Tab switcher */}
          <div style={{
            display: "flex",
            gap: "0",
            marginBottom: "40px",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-md)",
            overflow: "hidden",
            backgroundColor: "var(--cream-dark)",
          }}>
            {["login", "register"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                style={{
                  flex: 1,
                  padding: "12px",
                  border: "none",
                  backgroundColor: tab === t ? "var(--charcoal)" : "transparent",
                  color: tab === t ? "var(--cream)" : "var(--text-secondary)",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s",
                  fontFamily: "var(--font-body)",
                  letterSpacing: "0.3px",
                  textTransform: "capitalize",
                }}
              >
                {t === "login" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          {tab === "login" ? (
            <LoginForm login={login} navigate={navigate} />
          ) : (
            <RegisterForm onSuccess={() => setTab("login")} />
          )}
        </div>
      </div>
    </div>
  );
}

function LoginForm({ login, navigate }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", { username, password });
      const token = res.data.access;
      const me = await api.get("me/", { headers: { Authorization: `Bearer ${token}` } });
      login(me.data, token);
      navigate("/");
    } catch {
      setError("Invalid username or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: "600", marginBottom: "8px" }}>
        Welcome back
      </h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "32px", fontSize: "15px" }}>
        Sign in to your SAYMO account.
      </p>

      {error && <ErrorBanner message={error} />}

      <FormField label="Username" type="text" value={username} onChange={setUsername} placeholder="your_username" />
      <FormField label="Password" type="password" value={password} onChange={setPassword} placeholder="••••••••" />

      <button type="submit" disabled={loading} style={submitBtn}>
        {loading ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}

function RegisterForm({ onSuccess }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await axios.post("http://127.0.0.1:8000/api/register/", { username, email, password });
      onSuccess();
    } catch (err) {
      const data = err.response?.data;
      const msg = data?.username?.[0] || data?.email?.[0] || data?.password?.[0] || "Registration failed.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister}>
      <h1 style={{ fontFamily: "var(--font-display)", fontSize: "32px", fontWeight: "600", marginBottom: "8px" }}>
        Create account
      </h1>
      <p style={{ color: "var(--text-secondary)", marginBottom: "32px", fontSize: "15px" }}>
        Join SAYMO and start booking premium stays.
      </p>

      {error && <ErrorBanner message={error} />}

      <FormField label="Username" type="text" value={username} onChange={setUsername} placeholder="your_username" />
      <FormField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <FormField label="Password" type="password" value={password} onChange={setPassword} placeholder="Min. 8 characters" />

      <button type="submit" disabled={loading} style={submitBtn}>
        {loading ? "Creating account…" : "Create account"}
      </button>
    </form>
  );
}

function FormField({ label, type, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{
        display: "block",
        fontSize: "13px",
        fontWeight: "600",
        color: "var(--text-primary)",
        marginBottom: "8px",
        letterSpacing: "0.3px",
      }}>
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required
        style={{
          width: "100%",
          padding: "14px 16px",
          fontSize: "15px",
          border: "1.5px solid var(--border)",
          borderRadius: "var(--radius-md)",
          backgroundColor: "var(--white)",
          color: "var(--text-primary)",
          outline: "none",
          transition: "border-color 0.2s",
        }}
        onFocus={(e) => e.target.style.borderColor = "var(--gold)"}
        onBlur={(e) => e.target.style.borderColor = "var(--border)"}
      />
    </div>
  );
}

function ErrorBanner({ message }) {
  return (
    <div style={{
      padding: "12px 16px",
      backgroundColor: "#FEF2F2",
      border: "1px solid #FECACA",
      borderRadius: "var(--radius-sm)",
      color: "#DC2626",
      fontSize: "14px",
      marginBottom: "20px",
    }}>
      {message}
    </div>
  );
}

const submitBtn = {
  width: "100%",
  padding: "15px",
  marginTop: "8px",
  border: "none",
  borderRadius: "var(--radius-md)",
  backgroundColor: "var(--charcoal)",
  color: "var(--cream)",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "pointer",
  letterSpacing: "0.3px",
  transition: "opacity 0.2s, transform 0.15s",
  fontFamily: "var(--font-body)",
};

export default AuthPage;
