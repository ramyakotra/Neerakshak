import { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Complaints.css";
import BottomNav from "../components/BottomNav";

function Complaints() {
  const [complaints, setComplaints] =
    useState([]);

  const [loading, setLoading] =
    useState(true);


  // =========================================================
  // FETCH ONLY LOGGED-IN USER'S COMPLAINTS
  // =========================================================

  useEffect(() => {
    fetchComplaints();
  }, []);


  const fetchComplaints = async () => {
    try {

      setLoading(true);


      // -----------------------------------------------------
      // GET CURRENT USER
      // -----------------------------------------------------

      const savedUser =
        localStorage.getItem("user");


      if (!savedUser) {
        console.error(
          "No logged-in user found."
        );

        setComplaints([]);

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

        setComplaints([]);

        return;
      }


      if (!user?.id) {
        console.error(
          "User ID not found."
        );

        setComplaints([]);

        return;
      }


      console.log(
        "👤 Logged-in user:",
        user.id
      );


      // -----------------------------------------------------
      // GET ONLY THIS USER'S COMPLAINTS
      // -----------------------------------------------------

      const response =
        await axios.get(
          `http://localhost:5000/api/complaints/user/${user.id}`
        );


      console.log(
        "📋 My complaints:",
        response.data.data
      );


      setComplaints(
        response.data.data || []
      );

    } catch (error) {

      console.error(
        "❌ Error fetching my complaints:",
        error
      );

      setComplaints([]);

    } finally {

      setLoading(false);

    }
  };


  // =========================================================
  // STATUS CLASS
  // =========================================================

  const getStatusClass = (
    status
  ) => {

    if (status === "Pending") {
      return "user-status-pending";
    }

    if (
      status === "In Progress"
    ) {
      return "user-status-progress";
    }

    if (status === "Resolved") {
      return "user-status-resolved";
    }

    return "";
  };


  return (
    <div className="complaints-container">

      <h1>
        My Complaints
      </h1>


      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading ? (

        <p className="no-complaints">
          Loading your complaints...
        </p>

      ) : complaints.length === 0 ? (

        <p className="no-complaints">
          No complaints found.
        </p>

      ) : (

        complaints.map((item) => (

          <div
            className="complaint-card"
            key={item._id}
          >

            <h2>
              {item.issueType}
            </h2>


            <p>
              📍 {item.location}
            </p>


            <p>
              📝 {item.description}
            </p>


            <div className="user-status-section">

              <strong>
                Status:
              </strong>


              <span
                className={`user-status ${getStatusClass(
                  item.status
                )}`}
              >
                {item.status}
              </span>

            </div>

          </div>

        ))

      )}


      <BottomNav />

    </div>
  );
}

export default Complaints;