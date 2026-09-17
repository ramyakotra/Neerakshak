import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Admin.css";

import {
  FaUser,
  FaSearch,
  FaClipboardList,
  FaCheckCircle,
  FaTrash,
} from "react-icons/fa";

import { MdPendingActions } from "react-icons/md";
import { IoTime } from "react-icons/io5";

function Admin() {
  const navigate = useNavigate();

  const [complaints, setComplaints] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    fetchComplaints(token);
  }, [navigate]);

  const fetchComplaints = async (
    token = sessionStorage.getItem("adminToken")
  ) => {
    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    try {
      const response = await axios.get(
        "http://localhost:5000/api/complaints",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setComplaints(response.data.data || []);
    } catch (error) {
      console.error("❌ Error fetching complaints:", error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("admin");
        navigate("/admin-login", { replace: true });
      } else {
        alert("Failed to load complaints.");
      }
    }
  };

  const updateStatus = async (id, status) => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/api/complaints/${id}/status`,
        {
          status: status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Status updated:", response.data);

      setComplaints((currentComplaints) =>
        currentComplaints.map((complaint) =>
          complaint._id === id
            ? {
                ...complaint,
                status: status,
              }
            : complaint
        )
      );
    } catch (error) {
      console.error("❌ Status update failed:", error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("admin");
        navigate("/admin-login", { replace: true });
      } else {
        alert("Failed to update complaint status.");
      }
    }
  };

  const archiveComplaint = async (id) => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin-login", { replace: true });
      return;
    }

    const confirmed = window.confirm(
      "Remove this resolved complaint from the Admin Dashboard?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:5000/api/complaints/${id}/archive`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("✅ Complaint archived:", response.data);

      setComplaints((currentComplaints) =>
        currentComplaints.filter(
          (complaint) => complaint._id !== id
        )
      );
    } catch (error) {
      console.error("❌ Complaint archive failed:", error);

      if (
        error.response?.status === 401 ||
        error.response?.status === 403
      ) {
        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("admin");
        navigate("/admin-login", { replace: true });
      } else {
        alert(
          error.response?.data?.message ||
            "Failed to remove complaint."
        );
      }
    }
  };

  const getStatusClass = (status) => {
    if (status === "Pending") {
      return "status-pending";
    }

    if (status === "In Progress") {
      return "status-progress";
    }

    if (status === "Resolved") {
      return "status-resolved";
    }

    return "";
  };

  const getImageUrl = (image) => {
    if (!image) {
      return "";
    }

    if (
      image.startsWith("http://") ||
      image.startsWith("https://")
    ) {
      return image;
    }

    if (image.startsWith("/")) {
      return `http://localhost:5000${image}`;
    }

    return `http://localhost:5000/uploads/${image}`;
  };

  const totalComplaints = complaints.length;

  const pendingComplaints = complaints.filter(
    (complaint) => complaint.status === "Pending"
  ).length;

  const progressComplaints = complaints.filter(
    (complaint) => complaint.status === "In Progress"
  ).length;

  const resolvedComplaints = complaints.filter(
    (complaint) => complaint.status === "Resolved"
  ).length;

  const filteredComplaints = useMemo(() => {
    return complaints.filter((complaint) => {
      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        complaint.issueType?.toLowerCase().includes(search) ||
        complaint.location?.toLowerCase().includes(search) ||
        complaint.description?.toLowerCase().includes(search) ||
        complaint.status?.toLowerCase().includes(search);

      const matchesStatus =
        statusFilter === "All" ||
        complaint.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [complaints, searchTerm, statusFilter]);

  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <div className="admin-title-section">
          <div className="admin-title-icon">
            <FaUser />
          </div>

          <div>
            <h1>Admin Dashboard</h1>
            <p>Manage and monitor citizen complaints</p>
          </div>
        </div>

        <button
          className="admin-refresh-btn"
          onClick={() => fetchComplaints()}
        >
          ↻ Refresh
        </button>
      </div>

      <div className="admin-stats">
        <div className="stat-card total-stat">
          <div className="stat-icon">
            <FaClipboardList />
          </div>

          <div>
            <span>Total Complaints</span>
            <strong>{totalComplaints}</strong>
          </div>
        </div>

        <div className="stat-card pending-stat">
          <div className="stat-icon">
            <MdPendingActions />
          </div>

          <div>
            <span>Pending</span>
            <strong>{pendingComplaints}</strong>
          </div>
        </div>

        <div className="stat-card progress-stat">
          <div className="stat-icon">
            <IoTime />
          </div>

          <div>
            <span>In Progress</span>
            <strong>{progressComplaints}</strong>
          </div>
        </div>

        <div className="stat-card resolved-stat">
          <div className="stat-icon">
            <FaCheckCircle />
          </div>

          <div>
            <span>Resolved</span>
            <strong>{resolvedComplaints}</strong>
          </div>
        </div>
      </div>

      <div className="complaints-section">
        <div className="complaints-section-header">
          <div>
            <h2>All Complaints</h2>

            <p>
              {filteredComplaints.length} complaint
              {filteredComplaints.length !== 1 ? "s" : ""} found
            </p>
          </div>
        </div>

        <div className="admin-filters">
          <div className="admin-search-box">
            <FaSearch />

            <input
              type="text"
              placeholder="Search complaints..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <select
            className="admin-status-filter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>

          {(searchTerm || statusFilter !== "All") && (
            <button
              className="clear-filter-btn"
              onClick={clearFilters}
            >
              Clear
            </button>
          )}
        </div>

        {complaints.length === 0 ? (
          <div className="admin-empty-state">
            <div className="empty-icon">📋</div>

            <h3>No complaints yet</h3>

            <p>Citizen complaints will appear here.</p>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="admin-empty-state">
            <div className="empty-icon">🔍</div>

            <h3>No matching complaints</h3>

            <p>Try changing your search or filter.</p>

            <button
              className="empty-clear-btn"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="admin-complaints-list">
            {filteredComplaints.map((item) => (
              <div
                className="admin-card"
                key={item._id}
                onClick={() =>
                  navigate(`/complaint/${item._id}`)
                }
              >
                <div className="admin-card-top">
                  <div>
                    <h3>{item.issueType}</h3>

                    <p className="complaint-location">
                      📍 {item.location}
                    </p>
                  </div>

                  <span
                    className={`admin-status-badge ${getStatusClass(
                      item.status
                    )}`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="complaint-description">
                  📝 {item.description}
                </p>

                {item.image && (
                  <div className="admin-image-wrapper">
                    <img
                      src={getImageUrl(item.image)}
                      alt="Complaint evidence"
                      className="admin-complaint-image"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </div>
                )}

                <div
                  className="status-section"
                  onClick={(e) => e.stopPropagation()}
                >
                  <label>Update Status:</label>

                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(
                        item._id,
                        e.target.value
                      )
                    }
                    className={`status-select ${getStatusClass(
                      item.status
                    )}`}
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">
                      In Progress
                    </option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>

                {item.status === "Resolved" && (
                  <button
                    type="button"
                    className="remove-complaint-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      archiveComplaint(item._id);
                    }}
                  >
                    <FaTrash />
                    Remove Complaint
                  </button>
                )}

                <div className="view-details-text">
                  View complaint details →
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;