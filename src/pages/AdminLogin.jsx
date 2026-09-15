import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CitizenLogin.css";


function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

const handleLogin = () => {
  if (
    username.trim() === "admin" &&
    password.trim() === "admin123"
  ) {
    navigate("/admin");
  } else {
    alert("Invalid Admin Credentials");
  }
};

  return (
    <div className="login-container">

      <h1>👨‍💼 Admin Login</h1>

      <input
        type="text"
        placeholder="Admin Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Admin Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="login-btn"
        onClick={handleLogin}
      >
        Login
      </button>

    </div>
  );
}

export default AdminLogin;