import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";

import MenuCard from "../components/MenuCard";
import BottomNav from "../components/BottomNav";
import WeatherCard from "../components/WeatherCard";

import { HiOutlineDocumentReport } from "react-icons/hi";
import { FaClipboardList } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
import { MdFeedback } from "react-icons/md";

function Home() {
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

  const handleEmergency = () => {
    const confirmEmergency = window.confirm(
      "Are you sure you want to call emergency services (112)?"
    );

    if (!confirmEmergency) {
      return;
    }

    window.location.href = "tel:112";
  };

  return (
    <div className="home-container">

      {/* ================= TOP SECTION ================= */}

      <div className="home-top-section">

        {/* ================= WELCOME CARD ================= */}

        <div className="greeting-card">

          <div className="greeting-content">

            <h1>
              Welcome, {user ? user.firstName : "Citizen"} 👋
            </h1>

            <p>
              Stay informed. Save water. Protect our future.
            </p>

          </div>

        </div>


        {/* ================= WEATHER CARD ================= */}

        <div className="home-weather-wrapper">
          <WeatherCard />
        </div>

      </div>


      {/* ================= EMERGENCY ================= */}

      <div className="emergency-card">

        <div className="emergency-icon">
          🚨
        </div>

        <h2>
          Emergency
        </h2>

        <p>
          Need immediate emergency assistance?
        </p>

        <button
          className="sos-btn"
          type="button"
          onClick={handleEmergency}
        >
          SOS — Call 112
        </button>

        <small className="emergency-note">
          For police, fire, medical and other emergencies
        </small>

      </div>


      {/* ================= MENU CARDS ================= */}

      <MenuCard
        icon={<HiOutlineDocumentReport />}
        title="Report an Issue"
        description="Report water leakage, pipeline damage or water quality issues."
        onClick={() => navigate("/report")}
      />


      <MenuCard
        icon={<FaClipboardList />}
        title="Complaints"
        description="View all your submitted complaints."
        onClick={() => navigate("/complaints")}
      />


      <MenuCard
        icon={<IoSettingsSharp />}
        title="Settings"
        description="Manage your application settings."
        onClick={() => navigate("/settings")}
      />


      <MenuCard
        icon={<MdFeedback />}
        title="Feedback"
        description="Help us improve NeeRakshak."
        onClick={() => navigate("/feedback")}
      />


      {/* ================= BOTTOM NAV ================= */}

      <BottomNav />

    </div>
  );
}

export default Home;