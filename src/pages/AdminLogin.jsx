import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/CitizenLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [mfaRequired, setMfaRequired] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username.trim() || !password) {
      alert("Please enter username and password");
      return;
    }

    if (mfaRequired && !otp.trim()) {
      alert("Please enter the 6-digit authenticator code");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/admin/login`,
        {
          username: username.trim(),
          password,
          otp: otp.trim(),
        }
      );

      if (response.data.success) {
        sessionStorage.setItem("adminToken", response.data.token);

        sessionStorage.setItem(
          "admin",
          JSON.stringify(response.data.admin)
        );

        navigate("/admin");
      }
    } catch (error) {
      const data = error.response?.data;

      if (data?.mfaRequired) {
        setMfaRequired(true);
        alert("Enter the 6-digit code from your authenticator app.");
      } else if (data?.message) {
        alert(data.message);
      } else {
        alert("Unable to connect to server");
      }
    } finally {
      setLoading(false);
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

      {mfaRequired && (
        <input
          type="text"
          inputMode="numeric"
          maxLength={6}
          placeholder="6-Digit Authenticator Code"
          value={otp}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, "");
            setOtp(value);
          }}
        />
      )}

      <button
        className="login-btn"
        onClick={handleLogin}
        disabled={loading}
      >
        {loading
          ? "Verifying..."
          : mfaRequired
          ? "Verify & Login"
          : "Login"}
      </button>
    </div>
  );
}

export default AdminLogin;