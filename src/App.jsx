import { Routes, Route } from "react-router-dom";

import Splash from "./pages/Splash";
import RoleSelection from "./pages/RoleSelection";

import CitizenLogin from "./pages/CitizenLogin";
import CitizenRegister from "./pages/CitizenRegister";

import AdminLogin from "./pages/AdminLogin";
import Admin from "./pages/Admin";

import Home from "./pages/Home";
import ReportIssue from "./pages/ReportIssue";
import Complaints from "./pages/Complaints";
import ComplaintDetails from "./pages/ComplaintDetails";
import EditProfile from "./pages/EditProfile";

import Settings from "./pages/Settings";
import Feedback from "./pages/Feedback";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>

      {/* Splash */}
      <Route
        path="/"
        element={<Splash />}
      />

      {/* Role Selection */}
      <Route
        path="/role"
        element={<RoleSelection />}
      />

      {/* Citizen */}
      <Route
        path="/login"
        element={<CitizenLogin />}
      />

      <Route path="/edit-profile" element={<EditProfile />} />

      <Route
        path="/register"
        element={<CitizenRegister />}
      />

      <Route path="/profile" element={<Profile />} />

      <Route path="/feedback" element={<Feedback />} />

      {/* Admin */}
      <Route
        path="/admin-login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin"
        element={<Admin />}
      />


      {/* Citizen Home */}
      <Route
        path="/home"
        element={<Home />}
      />

      {/* Complaints */}
      <Route
        path="/complaint/:id"
        element={<ComplaintDetails />}
      />

      <Route
        path="/report"
        element={<ReportIssue />}
      />

      <Route
        path="/complaints"
        element={<Complaints />}
      />

      {/* Other Pages */}
      <Route
        path="/settings"
        element={<Settings />}
      />

      <Route
        path="/feedback"
        element={<Feedback />}
      />

    </Routes>
  );
}

export default App;