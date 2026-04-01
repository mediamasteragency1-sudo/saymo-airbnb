import { useState } from "react";
import axios from "axios";

function Login({ onGoToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/login/", {
        username,
        password,
      });

      localStorage.setItem("access", res.data.access);
      alert("Login réussi 🚀");
      window.location.href = "/";
    } catch (err) {
      console.error(err);
      alert("Erreur login");
    }
  };

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Connexion</h2>
      <p style={{ color: "#6b7280", marginBottom: "24px" }}>
        Connectez-vous pour accéder à votre espace.
      </p>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        style={inputStyle}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={inputStyle}
      />

      <button onClick={handleLogin} style={buttonStyle}>
        Login
      </button>

      <p style={{ marginTop: "18px" }}>
        Pas encore de compte ?{" "}
        <button onClick={onGoToRegister} style={linkButtonStyle}>
          Créer un compte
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

export default Login;