import { useNavigate } from "react-router-dom";
import "../styles/RoleSelection.css";
import { FaUser, FaUserCog } from "react-icons/fa";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="role-container">

      <h1>NeeRakshak</h1>

      <p>Select Login Type</p>

      <button
        className="role-btn user-btn"
        onClick={() => navigate("/login")}
      >
        <FaUser />
  <span>Citizen Login</span>
      </button>

      <button
        className="role-btn admin-btn"
        onClick={() => navigate("/admin-login")}
      >
        <FaUserCog />
  <span>Admin Login</span>
      </button>

    </div>
  );
}

export default RoleSelection;