import "../styles/BottomNav.css";
import {
  FaHome,
  FaClipboardList,
  FaUser
} from "react-icons/fa";
import {
  useLocation,
  useNavigate
} from "react-router-dom";

function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="bottom-nav">

      <div
        className={`nav-item ${
          location.pathname === "/home" ? "active" : ""
        }`}
        onClick={() => navigate("/home")}
      >
        <FaHome size={24} />
        <p>Home</p>
      </div>

      <div
        className={`nav-item ${
          location.pathname === "/complaints"
            ? "active"
            : ""
        }`}
        onClick={() => navigate("/complaints")}
      >
        <FaClipboardList size={24} />
        <p>Reports</p>
      </div>

      <div
        className={`nav-item ${
          location.pathname === "/profile"
            ? "active"
            : ""
        }`}
        onClick={() => navigate("/profile")}
      >
        <FaUser size={24} />
        <p>Profile</p>
      </div>

    </div>
  );
}

export default BottomNav;