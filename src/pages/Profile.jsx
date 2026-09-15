import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";
import BottomNav from "../components/BottomNav";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error reading user data:", error);
        setUser(null);
      }
    }
  }, []);

  // EDIT PROFILE
  const handleEditProfile = () => {
    navigate("/edit-profile");
  };

  // LOGOUT
  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmLogout) return;

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="profile-container">

      {/* HEADER */}
      <div className="profile-header">
        <h1>👤 Profile</h1>
      </div>

      {user ? (
        <div className="profile-card">

          {/* EDIT PROFILE BUTTON */}
          <button
            className="edit-profile-btn"
            onClick={handleEditProfile}
          >
            ✏️ Edit Profile
          </button>

          {/* PROFILE ICON */}
          <div className="profile-avatar">
            👤
          </div>

          {/* NAME */}
          <h2>
            {user.firstName} {user.lastName}
          </h2>

          <p className="profile-subtitle">
            NeeRakshak Citizen
          </p>

          {/* USER DETAILS */}
          <div className="profile-details">

            {/* FIRST NAME */}
            <div className="profile-detail">
              <span className="detail-icon">👤</span>

              <div>
                <label>First Name</label>
                <p>{user.firstName}</p>
              </div>
            </div>

            {/* LAST NAME */}
            <div className="profile-detail">
              <span className="detail-icon">👤</span>

              <div>
                <label>Last Name</label>
                <p>{user.lastName}</p>
              </div>
            </div>

            {/* AGE */}
            <div className="profile-detail">
              <span className="detail-icon">🎂</span>

              <div>
                <label>Age</label>
                <p>{user.age}</p>
              </div>
            </div>

            {/* SEX */}
            <div className="profile-detail">
              <span className="detail-icon">⚧️</span>

              <div>
                <label>Sex</label>
                <p>{user.sex}</p>
              </div>
            </div>

            {/* EMAIL */}
            <div className="profile-detail">
              <span className="detail-icon">📧</span>

              <div>
                <label>Email</label>
                <p>{user.email}</p>
              </div>
            </div>

          </div>

          {/* LOGOUT */}
          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>
      ) : (

        /* NO USER */
        <div className="profile-card">

          <div className="profile-avatar">
            👤
          </div>

          <h2>Profile</h2>

          <p>No user information found.</p>

          <button
            className="profile-login-btn"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>

        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <BottomNav />

    </div>
  );
}

export default Profile;