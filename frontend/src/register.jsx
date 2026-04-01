import { useState } from "react";
import axios from "axios";

function Register({ onGoToLogin }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/register/", {
        username,
        email,
        password,
      });

      alert(res.data.message || "Compte créé avec succès");
      setUsername("");
      setEmail("");
      setPassword("");
      onGoToLogin();
    } catch (err) {
      console.error(err);
      alert("Erreur register");
    }
  };

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Créer un compte</h2>
      <p style={{ color: "#6b7280", marginBottom: "24px" }}>
        Rejoignez SAYMO pour réserver des logements premium.
      </p>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={inputStyle}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      <button onClick={handleRegister} style={buttonStyle}>
        Register
      </button>

      <p style={{ marginTop: "18px" }}>
        Déjà un compte ?{" "}
        <button onClick={onGoToLogin} style={linkButtonStyle}>
          Se connecter
        </button>
      </p>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px 16px",
  marginBottom: "14px",
  borderRadius: "14px",
  border: "1px solid #d1d5db",
  outline: "none",
  fontSize: "14px",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "14px",
  border: "none",
  borderRadius: "14px",
  backgroundColor: "#111827",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
};

const linkButtonStyle = {
  border: "none",
  background: "none",
  color: "#111827",
  fontWeight: "600",
  cursor: "pointer",
};

export default Register;