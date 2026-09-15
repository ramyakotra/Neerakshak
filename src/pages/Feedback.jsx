import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Feedback.css";

function Feedback() {
  const navigate = useNavigate();

  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please select a rating.");
      return;
    }

    if (!feedback.trim()) {
      alert("Please enter your feedback.");
      return;
    }

    const savedUser = localStorage.getItem("user");
    const user = savedUser ? JSON.parse(savedUser) : null;

    const newFeedback = {
      id: Date.now(),
      userName: user
        ? `${user.firstName} ${user.lastName}`
        : "Citizen",
      email: user ? user.email : "",
      rating: rating,
      feedback: feedback.trim(),
      createdAt: new Date().toISOString(),
    };

    const existingFeedback =
      JSON.parse(localStorage.getItem("neerakshakFeedback")) || [];

    existingFeedback.push(newFeedback);

    localStorage.setItem(
      "neerakshakFeedback",
      JSON.stringify(existingFeedback)
    );

    setSubmitted(true);
    setRating(0);
    setFeedback("");
  };

  return (
    <div className="feedback-container">

      <div className="feedback-header">
        <button
          className="feedback-back-btn"
          onClick={() => navigate("/home")}
        >
          ← Back
        </button>

        <h1>💬 Feedback</h1>
      </div>

      <div className="feedback-card">

        {!submitted ? (
          <>
            <div className="feedback-intro">
              <h2>We value your feedback 💙</h2>

              <p>
                Tell us about your experience with NeeRakshak.
                Your feedback helps us improve the platform.
              </p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Rating */}
              <div className="rating-section">
                <h3>How was your experience?</h3>

                <div className="stars">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={
                        star <= rating
                          ? "star selected"
                          : "star"
                      }
                      onClick={() => setRating(star)}
                    >
                      ★
                    </button>
                  ))}
                </div>

                <p className="rating-text">
                  {rating === 0
                    ? "Select a rating"
                    : `${rating} out of 5`}
                </p>
              </div>

              {/* Feedback */}
              <div className="feedback-input-section">
                <label htmlFor="feedback">
                  Your Feedback
                </label>

                <textarea
                  id="feedback"
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  placeholder="Tell us what you liked or what we can improve..."
                  rows="6"
                />
              </div>

              <button
                type="submit"
                className="submit-feedback-btn"
              >
                Submit Feedback
              </button>

            </form>
          </>
        ) : (
          <div className="feedback-success">

            <div className="success-icon">
              ✓
            </div>

            <h2>Thank You! 💙</h2>

            <p>
              Your feedback has been submitted successfully.
            </p>

            <button
              className="home-feedback-btn"
              onClick={() => navigate("/home")}
            >
              Back to Home
            </button>

            <button
              className="another-feedback-btn"
              onClick={() => setSubmitted(false)}
            >
              Give Another Feedback
            </button>

          </div>
        )}

      </div>
    </div>
  );
}

export default Feedback;