import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/CitizenRegister.css";

function CitizenRegister() {
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [errors, setErrors] = useState({});

  const handleRegister = async () => {
    let newErrors = {};

    // First Name
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    // Last Name
    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    // Age
    if (!age) {
      newErrors.age = "Age is required";
    }

    // Sex
    if (!sex) {
      newErrors.sex = "Please select";
    }

    // Email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    }

    // Password
    if (!password) {
      newErrors.password = "Password is required";
    }

    // Confirm Password
    if (!confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    }

    // Password Match
    if (
      password &&
      confirmPassword &&
      password !== confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    // Show validation errors
    setErrors(newErrors);

    // Stop if there are errors
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/users/register`,
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          age: age,
          sex: sex,
          email: email.trim(),
          password: password,
        }
      );

      console.log("REGISTER RESPONSE:", response.data);

      alert("Registration successful! Welcome to NeeRakshak!");

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.data)
      );

      navigate("/home");

    } catch (error) {
      console.error("REGISTER ERROR:", error);

      console.error(
        "SERVER RESPONSE:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        "Registration failed"
      );
    }
  };

  return (
    <div className="register-container">

      <h1>👤 Citizen Registration</h1>

      {/* First Name */}
      <input
        type="text"
        placeholder="First Name"
        value={firstName}
        onChange={(e) =>
          setFirstName(e.target.value)
        }
        className={
          errors.firstName ? "error-input" : ""
        }
      />

      {errors.firstName && (
        <p className="error-text">
          {errors.firstName}
        </p>
      )}

      {/* Last Name */}
      <input
        type="text"
        placeholder="Last Name"
        value={lastName}
        onChange={(e) =>
          setLastName(e.target.value)
        }
        className={
          errors.lastName ? "error-input" : ""
        }
      />

      {errors.lastName && (
        <p className="error-text">
          {errors.lastName}
        </p>
      )}

      {/* Age */}
      <input
        type="number"
        placeholder="Age"
        value={age}
        onChange={(e) =>
          setAge(e.target.value)
        }
        className={
          errors.age ? "error-input" : ""
        }
      />

      {errors.age && (
        <p className="error-text">
          {errors.age}
        </p>
      )}

      {/* Sex */}
      <select
        value={sex}
        onChange={(e) =>
          setSex(e.target.value)
        }
        className={
          errors.sex ? "error-input" : ""
        }
      >
        <option value="">
          Select Sex
        </option>

        <option value="Male">
          Male
        </option>

        <option value="Female">
          Female
        </option>

        <option value="Other">
          Other
        </option>
      </select>

      {errors.sex && (
        <p className="error-text">
          {errors.sex}
        </p>
      )}

      {/* Email */}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
          setEmail(e.target.value)
        }
        className={
          errors.email ? "error-input" : ""
        }
      />

      {errors.email && (
        <p className="error-text">
          {errors.email}
        </p>
      )}

      {/* Password */}
      <input
        type="password"
        placeholder="Set Password"
        value={password}
        onChange={(e) =>
          setPassword(e.target.value)
        }
        className={
          errors.password ? "error-input" : ""
        }
      />

      {errors.password && (
        <p className="error-text">
          {errors.password}
        </p>
      )}

      {/* Confirm Password */}
      <input
        type="password"
        placeholder="Confirm Password"
        value={confirmPassword}
        onChange={(e) =>
          setConfirmPassword(e.target.value)
        }
        className={
          errors.confirmPassword
            ? "error-input"
            : ""
        }
      />

      {errors.confirmPassword && (
        <p className="error-text">
          {errors.confirmPassword}
        </p>
      )}

      {/* Register Button */}
      <button
        className="register-btn"
        onClick={handleRegister}
      >
        Register
      </button>

      {/* Login Link */}
      <p className="login-link">
        Already have an account?{" "}
        <span
          onClick={() => navigate("/login")}
        >
          Login
        </span>
      </p>

    </div>
  );
}

export default CitizenRegister;