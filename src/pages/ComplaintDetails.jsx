import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "../styles/ComplaintDetails.css";

function ComplaintDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    fetchComplaint();
  }, [id]);

  const fetchComplaint = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/complaints`
      );

      const complaints = response.data.data || [];

      const foundComplaint = complaints.find(
        (item) => item._id === id
      );

      if (!foundComplaint) {
        setComplaint(null);
        return;
      }

      setComplaint(foundComplaint);

    } catch (error) {
      console.error(
        "❌ Error fetching complaint:",
        error
      );

      setComplaint(null);

    } finally {
      setLoading(false);
    }
  };


  const updateStatus = async (newStatus) => {
    if (!complaint) {
      return;
    }

    try {
      setUpdating(true);

      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/api/complaints/${complaint._id}/status`,
        {
          status: newStatus,
        }
      );

      console.log(
        "✅ Complaint status updated:",
        response.data
      );

      setComplaint((currentComplaint) => ({
        ...currentComplaint,
        status: newStatus,
      }));

    } catch (error) {
      console.error(
        "❌ Failed to update status:",
        error
      );

      alert(
        "Failed to update complaint status."
      );

    } finally {
      setUpdating(false);
    }
  };


  const getStatusClass = (status) => {
    if (status === "Pending") {
      return "details-status-pending";
    }

    if (status === "In Progress") {
      return "details-status-progress";
    }

    if (status === "Resolved") {
      return "details-status-resolved";
    }

    return "";
  };


  const formatDate = (date) => {
    if (!date) {
      return "Not available";
    }

    return new Date(date).toLocaleString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }
    );
  };


  if (loading) {
    return (
      <div className="complaint-details-container">

        <div className="details-loading-card">

          <div className="details-loading-icon">
            ⏳
          </div>

          <h2>
            Loading complaint...
          </h2>

          <p>
            Please wait while we fetch the complaint details.
          </p>

        </div>

      </div>
    );
  }


  if (!complaint) {
    return (
      <div className="complaint-details-container">

        <div className="details-not-found-card">

          <div className="details-not-found-icon">
            🔍
          </div>

          <h2>
            Complaint Not Found
          </h2>

          <p>
            The complaint you are looking for
            could not be found.
          </p>

          <button
            className="details-back-btn"
            onClick={() => navigate("/admin")}
          >
            ← Back to Dashboard
          </button>

        </div>

      </div>
    );
  }


  return (
    <div className="complaint-details-container">

      {/* ================= HEADER ================= */}

      <div className="complaint-details-header">

        <button
          className="details-back-button"
          onClick={() => navigate("/admin")}
        >
          ← Back to Dashboard
        </button>

        <h1>
          Complaint Details
        </h1>

        <p>
          Review complaint information and update its status.
        </p>

      </div>


      {/* ================= MAIN CARD ================= */}

      <div className="complaint-details-card">


        {/* ================= TITLE ================= */}

        <div className="details-title-row">

          <div>

            <span className="details-label">
              ISSUE TYPE
            </span>

            <h2>
              {complaint.issueType}
            </h2>

          </div>


          <span
            className={`details-status ${getStatusClass(
              complaint.status
            )}`}
          >
            {complaint.status}
          </span>

        </div>

        {/* ================= IMAGE ================= */}

        {complaint.image && (
          <div className="details-image-section">

            <span className="details-label">
              UPLOADED IMAGE
            </span>

            <img
              src={complaint.image}
              alt="Complaint evidence"
              className="complaint-details-image"
            />

          </div>
        )}


        {/* ================= INFORMATION ================= */}

        <div className="details-information">


          <div className="details-information-item">

            <span className="details-info-icon">
              📍
            </span>

            <div>
              <span className="details-label">
                LOCATION
              </span>

              <p>
                {complaint.location}
              </p>
            </div>

          </div>


          <div className="details-information-item">

            <span className="details-info-icon">
              🕒
            </span>

            <div>
              <span className="details-label">
                SUBMITTED ON
              </span>

              <p>
                {formatDate(
                  complaint.createdAt
                )}
              </p>
            </div>

          </div>


          <div className="details-information-item">

            <span className="details-info-icon">
              🔄
            </span>

            <div>
              <span className="details-label">
                LAST UPDATED
              </span>

              <p>
                {formatDate(
                  complaint.updatedAt
                )}
              </p>
            </div>

          </div>

        </div>


        {/* ================= DESCRIPTION ================= */}

        <div className="details-description-section">

          <span className="details-label">
            DESCRIPTION
          </span>

          <div className="details-description-box">

            <p>
              {complaint.description}
            </p>

          </div>

        </div>


        {/* ================= STATUS UPDATE ================= */}

        <div className="details-status-section">

          <div>

            <span className="details-label">
              UPDATE COMPLAINT STATUS
            </span>

            <p>
              Change the current status of this complaint.
            </p>

          </div>


          <select
            value={complaint.status}
            disabled={updating}
            onChange={(e) =>
              updateStatus(e.target.value)
            }
            className={`details-status-select ${getStatusClass(
              complaint.status
            )}`}
          >

            <option value="Pending">
              Pending
            </option>

            <option value="In Progress">
              In Progress
            </option>

            <option value="Resolved">
              Resolved
            </option>

          </select>

        </div>


        {updating && (
          <div className="status-updating-message">
            Updating complaint status...
          </div>
        )}


      </div>


      {/* ================= BOTTOM BACK BUTTON ================= */}

      <button
        className="details-bottom-back"
        onClick={() => navigate("/admin")}
      >
        ← Back to Admin Dashboard
      </button>

    </div>
  );
}

export default ComplaintDetails;