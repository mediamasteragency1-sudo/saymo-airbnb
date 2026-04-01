import { useState } from "react";
import Login from "../login";
import Register from "../register";

function AuthPage() {
  const [page, setPage] = useState("login");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f9fafb",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          backgroundColor: "#fff",
          borderRadius: "24px",
          boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
          padding: "32px",
        }}
      >
        {page === "login" ? (
          <Login onGoToRegister={() => setPage("register")} />
        ) : (
          <Register onGoToLogin={() => setPage("login")} />
        )}
      </div>
    </div>
  );
}

export default AuthPage;