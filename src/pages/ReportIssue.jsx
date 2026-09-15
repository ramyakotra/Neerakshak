import { useState } from "react";
import axios from "axios";
import "../styles/ReportIssue.css";

function ReportIssue() {
  const [issueType, setIssueType] =
    useState("Water Leakage");

  const [location, setLocation] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [image, setImage] =
    useState(null);

  const [imagePreview, setImagePreview] =
    useState(null);

  const [errors, setErrors] =
    useState({});

  const [success, setSuccess] =
    useState(false);


  // =========================================================
  // IMAGE
  // =========================================================

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);

      setImagePreview(
        URL.createObjectURL(file)
      );
    }
  };


  // =========================================================
  // GET LOCATION
  // =========================================================

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert(
        "Geolocation is not supported."
      );

      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat =
          position.coords.latitude;

        const lon =
          position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );

          const data =
            await response.json();

          const address =
            data.address;

          const place =
            address.amenity ||
            address.suburb ||
            address.village ||
            address.town ||
            "";

          const city =
            address.city ||
            address.county ||
            "";

          const state =
            address.state || "";

          setLocation(
            `${place}, ${city}, ${state}`
          );

        } catch (error) {
          console.error(
            "Location error:",
            error
          );

          alert(
            "Unable to fetch location."
          );
        }
      },
      (error) => {
        alert(error.message);
      }
    );
  };


  // =========================================================
  // CLEAR LOCATION
  // =========================================================

  const clearLocation = () => {
    setLocation("");
  };


  // =========================================================
  // SUBMIT
  // =========================================================

  const handleSubmit = async () => {
    let newErrors = {};


    if (!location.trim()) {
      newErrors.location =
        "Location is required";
    }


    if (!description.trim()) {
      newErrors.description =
        "Description is required";
    }


    if (!image) {
      newErrors.image =
        "Please upload an image";
    }


    setErrors(newErrors);


    if (
      Object.keys(newErrors).length > 0
    ) {
      return;
    }


    // =====================================================
    // GET LOGGED-IN USER
    // =====================================================

    const savedUser =
      localStorage.getItem("user");


    if (!savedUser) {
      alert(
        "Please login before submitting a complaint."
      );

      return;
    }


    let user;

    try {
      user = JSON.parse(savedUser);
    } catch (error) {
      console.error(
        "Error reading user:",
        error
      );

      alert(
        "Unable to identify the logged-in user."
      );

      return;
    }


    if (!user?.id) {
      alert(
        "User information is missing. Please login again."
      );

      return;
    }


    try {

      const response =
        await axios.post(
          "http://localhost:5000/api/complaints",
          {
            userId: user.id,

            issueType,

            location,

            description,

            image: image
              ? image.name
              : "",
          }
        );


      console.log(
        "✅ Complaint submitted:",
        response.data
      );


      setSuccess(true);

      setIssueType(
        "Water Leakage"
      );

      setLocation("");

      setDescription("");

      setImage(null);

      setImagePreview(null);

      setErrors({});

    } catch (error) {

      console.error(
        "❌ Complaint submission error:",
        error
      );

      alert(
        error.response?.data?.message ||
          "Failed to submit complaint."
      );
    }
  };


  return (
    <div className="report-container">

      <h1>
        Report Water Issue
      </h1>


      {/* =====================================================
          ISSUE TYPE
      ===================================================== */}

      <label>
        Issue Type
      </label>

      <select
        value={issueType}
        onChange={(e) =>
          setIssueType(e.target.value)
        }
      >
        <option>
          Water Leakage
        </option>

        <option>
          No Water Supply
        </option>

        <option>
          Dirty Water
        </option>

        <option>
          Pipe Damage
        </option>
      </select>


      {/* =====================================================
          LOCATION
      ===================================================== */}

      <label>
        Location
      </label>

      <input
        type="text"
        placeholder="Enter Location"
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)
        }
        className={
          errors.location
            ? "error-input"
            : ""
        }
      />


      {errors.location && (
        <p className="error-text">
          {errors.location}
        </p>
      )}


      {!location ? (
        <button
          type="button"
          className="location-btn"
          onClick={getLocation}
        >
          📍 Use Current Location
        </button>
      ) : (
        <button
          type="button"
          className="location-btn"
          onClick={clearLocation}
        >
          Clear Location
        </button>
      )}


      {/* =====================================================
          DESCRIPTION
      ===================================================== */}

      <label>
        Description
      </label>

      <textarea
        rows="5"
        placeholder="Describe the issue..."
        value={description}
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
        className={
          errors.description
            ? "error-input"
            : ""
        }
      ></textarea>


      {errors.description && (
        <p className="error-text">
          {errors.description}
        </p>
      )}


      {/* =====================================================
          IMAGE
      ===================================================== */}

      <label>
        Upload Image
      </label>

      <input
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleImage}
      />


      {errors.image && (
        <p className="error-text">
          {errors.image}
        </p>
      )}


      {imagePreview && (
        <img
          src={imagePreview}
          alt="Preview"
          className="preview-image"
        />
      )}


      {/* =====================================================
          SUBMIT
      ===================================================== */}

      <button
        className="submit-btn"
        onClick={handleSubmit}
      >
        Submit Report
      </button>


      {/* =====================================================
          SUCCESS POPUP
      ===================================================== */}

      {success && (
        <div className="success-popup">

          <h2>
            ✅ Report Submitted Successfully
          </h2>

          <button
            className="submit-btn"
            onClick={() =>
              setSuccess(false)
            }
          >
            OK
          </button>

        </div>
      )}

    </div>
  );
}

export default ReportIssue;