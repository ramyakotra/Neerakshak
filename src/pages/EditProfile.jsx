import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/EditProfile.css";

function EditProfile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [sex, setSex] = useState("");

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      navigate("/login");
      return;
    }

    try {
      const parsedUser = JSON.parse(savedUser);

      setUser(parsedUser);
      setFirstName(parsedUser.firstName || "");
      setLastName(parsedUser.lastName || "");
      setAge(parsedUser.age || "");
      setSex(parsedUser.sex || "");
    } catch (error) {
      console.error("Error loading user:", error);
      navigate("/login");
    }
  }, [navigate]);

  const handleSave = async (e) => {
    e.preventDefault();

    if (!firstName.trim()) {
      alert("Please enter your first name.");
      return;
    }

    if (!lastName.trim()) {
      alert("Please enter your last name.");
      return;
    }

    if (!age) {
      alert("Please enter your age.");
      return;
    }

    if (!sex) {
      alert("Please select your sex.");
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/api/users/${user.id}`,
        {
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          age: age,
          sex: sex,
        }
      );

      const updatedUser = response.data.data;

      // Update browser storage
      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );

      alert("Profile updated successfully!");

      navigate("/profile");

    } catch (error) {
      console.error("UPDATE PROFILE ERROR:", error);

      alert(
        error.response?.data?.message ||
        "Failed to update profile."
      );
    }
  };

  return (
    <div className="edit-profile-container">

      <div className="edit-profile-header">
        <button
          className="edit-back-btn"
          onClick={() => navigate("/profile")}
        >
          ← Back
        </button>

        <h1>✏️ Edit Profile</h1>
      </div>

      <div className="edit-profile-card">

        <div className="edit-profile-avatar">
          👤
        </div>

        <form onSubmit={handleSave}>

          <div className="edit-field">
            <label>First Name</label>

            <input
              type="text"
              value={firstName}
              onChange={(e) =>
                setFirstName(e.target.value)
              }
              placeholder="Enter first name"
            />
          </div>

          <div className="edit-field">
            <label>Last Name</label>

            <input
              type="text"
              value={lastName}
              onChange={(e) =>
                setLastName(e.target.value)
              }
              placeholder="Enter last name"
            />
          </div>

          <div className="edit-field">
            <label>Age</label>

            <input
              type="number"
              value={age}
              onChange={(e) =>
                setAge(e.target.value)
              }
              placeholder="Enter age"
            />
          </div>

          <div className="edit-field">
            <label>Sex</label>

            <select
              value={sex}
              onChange={(e) =>
                setSex(e.target.value)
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
          </div>

          <div className="edit-email-section">

            <label>Email</label>

            <input
              type="email"
              value={user?.email || ""}
              disabled
            />

            <p>
              Email cannot be changed.
            </p>

          </div>

          <button
            type="submit"
            className="save-profile-btn"
          >
            💾 Save Changes
          </button>

        </form>

      </div>

    </div>
  );
}

export default EditProfile;