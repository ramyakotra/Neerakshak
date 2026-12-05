import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "../styles/ReportIssue.css";

function ReportIssue() {
  const [issueType, setIssueType] = useState("Water Leakage");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState("");

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.stop();
      });

      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.srcObject = null;
    }

    setCameraOpen(false);
  };

  const removeImage = () => {
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(null);
    setImagePreview(null);

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith("image/")) {
      setErrors((prev) => ({
        ...prev,
        image: "Please select an image file.",
      }));

      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        image: "Image size must be less than 5 MB.",
      }));

      e.target.value = "";
      return;
    }

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImage(file);
    setImagePreview(URL.createObjectURL(file));

    setErrors((prev) => ({
      ...prev,
      image: "",
    }));
  };

  const openCamera = async () => {
    setCameraError("");

    if (
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setCameraError("Camera unavailable for this device.");
      return;
    }

    try {
      stopCamera();

      const stream =
        await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

      streamRef.current = stream;
      setCameraOpen(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
    } catch (error) {
      console.error("Camera error:", error);

      if (error.name === "NotFoundError") {
        setCameraError("Camera unavailable for this device.");
      } else if (error.name === "NotAllowedError") {
        setCameraError(
          "Camera permission was denied. Please allow camera access."
        );
      } else if (error.name === "NotReadableError") {
        setCameraError(
          "Camera is currently being used by another application."
        );
      } else {
        setCameraError("Unable to access the camera.");
      }

      stopCamera();
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;

    if (!video || !video.videoWidth || !video.videoHeight) {
      alert("Camera is not ready yet. Please wait.");
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const context = canvas.getContext("2d");

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    canvas.toBlob(
      (blob) => {
        if (!blob) {
          alert("Unable to capture photo.");
          return;
        }

        const file = new File(
          [blob],
          `complaint-photo-${Date.now()}.jpg`,
          {
            type: "image/jpeg",
          }
        );

        if (imagePreview) {
          URL.revokeObjectURL(imagePreview);
        }

        setImage(file);
        setImagePreview(URL.createObjectURL(file));

        setErrors((prev) => ({
          ...prev,
          image: "",
        }));

        stopCamera();
      },
      "image/jpeg",
      0.9
    );
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.stop();
        });
      }

      if (videoRef.current) {
        videoRef.current.srcObject = null;
      }

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const getLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );

          const data = await response.json();
          const address = data.address;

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

          const state = address.state || "";

          setLocation(
            `${place}, ${city}, ${state}`
          );
        } catch (error) {
          console.error("Location error:", error);
          alert("Unable to fetch location.");
        }
      },
      (error) => {
        alert(error.message);
      }
    );
  };

  const clearLocation = () => {
    setLocation("");
  };

  const handleSubmit = async () => {
    stopCamera();

    const newErrors = {};

    if (!location.trim()) {
      newErrors.location = "Location is required";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!image) {
      newErrors.image = "Please upload an image";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      alert("Please login before submitting a complaint.");
      return;
    }

    let user;

    try {
      user = JSON.parse(savedUser);
    } catch (error) {
      console.error("Error reading user:", error);
      alert("Unable to identify the logged-in user.");
      return;
    }

    if (!user?.id) {
      alert("User information is missing. Please login again.");
      return;
    }

    try {
      const formData = new FormData();

      formData.append("userId", user.id);
      formData.append("issueType", issueType);
      formData.append("location", location);
      formData.append("description", description);
      formData.append("image", image);

      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/complaints`,
        formData
      );

      console.log("Complaint submitted:", response.data);

      stopCamera();

      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }

      setSuccess(true);
      setIssueType("Water Leakage");
      setLocation("");
      setDescription("");
      setImage(null);
      setImagePreview(null);
      setErrors({});
    } catch (error) {
      console.error(
        "Complaint submission error:",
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
      <h1>Report Water Issue</h1>

      <label>Issue Type</label>

      <select
        value={issueType}
        onChange={(e) => setIssueType(e.target.value)}
      >
        <option>Water Leakage</option>
        <option>No Water Supply</option>
        <option>Dirty Water</option>
        <option>Pipe Damage</option>
      </select>

      <label>Location</label>

      <input
        type="text"
        placeholder="Enter Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className={errors.location ? "error-input" : ""}
      />

      {errors.location && (
        <p className="error-text">{errors.location}</p>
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

      <label>Description</label>

      <textarea
        rows="5"
        placeholder="Describe the issue..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className={errors.description ? "error-input" : ""}
      />

      {errors.description && (
        <p className="error-text">
          {errors.description}
        </p>
      )}

      <label>Upload Evidence</label>

      <div className="evidence-buttons">
        <label
          htmlFor="image-upload"
          className="evidence-btn"
        >
          📁 Choose from Device
        </label>

        <input
          id="image-upload"
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <button
          type="button"
          className="evidence-btn"
          onClick={openCamera}
        >
          📷 Take Photo
        </button>
      </div>

      {cameraOpen && (
        <div className="camera-container">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="camera-preview"
          />

          <div className="camera-actions">
            <button
              type="button"
              className="capture-btn"
              onClick={capturePhoto}
            >
              📸 Capture Photo
            </button>

            <button
              type="button"
              className="cancel-camera-btn"
              onClick={stopCamera}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {cameraError && (
        <p className="camera-error">
          📷 {cameraError}
        </p>
      )}

      {errors.image && (
        <p className="error-text">{errors.image}</p>
      )}

      {imagePreview && (
        <div className="image-preview-wrapper">
          <img
            src={imagePreview}
            alt="Selected evidence"
            className="preview-image"
          />

          <button
            type="button"
            className="remove-image-btn"
            onClick={removeImage}
            aria-label="Remove uploaded image"
            title="Remove image"
          >
            ×
          </button>
        </div>
      )}

      <button
        className="submit-btn"
        onClick={handleSubmit}
      >
        Submit Report
      </button>

      {success && (
        <div className="success-popup">
          <h2>✅ Report Submitted Successfully</h2>

          <button
            className="submit-btn"
            onClick={() => setSuccess(false)}
          >
            OK
          </button>
        </div>
      )}
    </div>
  );
}

export default ReportIssue;
