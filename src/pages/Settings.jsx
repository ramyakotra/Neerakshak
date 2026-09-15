import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Settings.css";

function Settings() {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState(true);
  const [locationAccess, setLocationAccess] = useState(true);
  const [waterAlerts, setWaterAlerts] = useState(true);

  useEffect(() => {
    const savedSettings = localStorage.getItem("neerakshakSettings");

    if (savedSettings) {
      const settings = JSON.parse(savedSettings);

      setNotifications(settings.notifications);
      setLocationAccess(settings.locationAccess);
      setWaterAlerts(settings.waterAlerts);
    }
  }, []);

  const saveSettings = (updatedSettings) => {
    localStorage.setItem(
      "neerakshakSettings",
      JSON.stringify(updatedSettings)
    );
  };

  const handleNotifications = () => {
    const newValue = !notifications;

    setNotifications(newValue);

    saveSettings({
      notifications: newValue,
      locationAccess,
      waterAlerts,
    });
  };

  const handleLocationAccess = () => {
    const newValue = !locationAccess;

    setLocationAccess(newValue);

    saveSettings({
      notifications,
      locationAccess: newValue,
      waterAlerts,
    });
  };

  const handleWaterAlerts = () => {
    const newValue = !waterAlerts;

    setWaterAlerts(newValue);

    saveSettings({
      notifications,
      locationAccess,
      waterAlerts: newValue,
    });
  };

  return (
    <div className="settings-container">

      <div className="settings-header">
        <button
          className="settings-back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

        <h1>⚙️ Settings</h1>
      </div>

      <div className="settings-card">

        <h2>Preferences</h2>

        {/* Notifications */}
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">🔔</div>

            <div>
              <h3>Notifications</h3>
              <p>Receive updates about your complaints.</p>
            </div>
          </div>

          <button
            className={`toggle-btn ${
              notifications ? "toggle-on" : "toggle-off"
            }`}
            onClick={handleNotifications}
          >
            <span></span>
          </button>
        </div>

        {/* Location */}
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">📍</div>

            <div>
              <h3>Location Access</h3>
              <p>Allow location access for issue reporting.</p>
            </div>
          </div>

          <button
            className={`toggle-btn ${
              locationAccess ? "toggle-on" : "toggle-off"
            }`}
            onClick={handleLocationAccess}
          >
            <span></span>
          </button>
        </div>

        {/* Water Alerts */}
        <div className="setting-item">
          <div className="setting-info">
            <div className="setting-icon">💧</div>

            <div>
              <h3>Water Alerts</h3>
              <p>Receive important local water alerts.</p>
            </div>
          </div>

          <button
            className={`toggle-btn ${
              waterAlerts ? "toggle-on" : "toggle-off"
            }`}
            onClick={handleWaterAlerts}
          >
            <span></span>
          </button>
        </div>

        <div className="settings-divider"></div>

        {/* About */}
        <div className="about-section">
          <h2>ℹ️ About NeeRakshak</h2>

          <p>
            NeeRakshak is a citizen-focused platform that helps people
            report and track water-related issues in their locality.
          </p>

          <p className="version-text">
            Version 1.0.0
          </p>
        </div>

      </div>
    </div>
  );
}

export default Settings;