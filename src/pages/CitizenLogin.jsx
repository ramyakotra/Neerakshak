import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/CitizenLogin.css";

function CitizenLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const handleLogin = async () => {
    let newErrors = {};

    if (!username.trim()) {
      newErrors.username = "Email is required";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/login`,
        {
          email: username,
          password: password,
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.data)
      );

      navigate("/home");

    } catch (error) {
      alert(
        error.response?.data?.message ||
        "Login failed"
      );
    }
  };

  return (
    <div className="login-container">

      <h1>👤 Citizen Login</h1>

      <input
        type="email"
        placeholder="Email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className={errors.username ? "error-input" : ""}
      />

      {errors.username && (
        <p className="error-text">
          {errors.username}
        </p>
      )}

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className={errors.password ? "error-input" : ""}
      />

      {errors.password && (
        <p className="error-text">
          {errors.password}
        </p>
      )}

      <button
        className="login-btn"
        onClick={handleLogin}
      >
        Login
      </button>

      <p className="register-link">
        Don't have an account?{" "}
        <span onClick={() => navigate("/register")}>
          Register
        </span>
      </p>

    </div>
  );
}

export default CitizenLogin;