import { useNavigate } from "react-router-dom";
import "../styles/Splash.css";
import logo from "../assets/images/logo.png";

function Splash() {
  const navigate = useNavigate();

  return (
    <div className="splash-container">
      <div className="logo-section">
        <img src={logo} alt="NeeRakshak Logo" className="logo-image" />

        <h1 className="logo-text">NeeRakshak</h1>

        <p className="tagline">
          Save Blue. Live Green.
        </p>
      </div>

      <button
  className="start-btn"
  onClick={() => navigate("/role")}
>
  Get Started
</button>
    </div>
  );
}

export default Splash;