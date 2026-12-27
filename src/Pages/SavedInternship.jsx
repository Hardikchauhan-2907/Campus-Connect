import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/SavedInternship.css";
import API_URL from "../confg/api";

const SavedInternship = () => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedInternship = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/api/saved`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
            return;
          }
          throw new Error(data.message || "Application Failed");
        }
        console.log("API DATA:", data);
        setSaved(data.savedinternship);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    savedInternship();
  }, [navigate]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  if (saved.length === 0) {
    return <p>No saved internships yet.</p>;
  }

  const handleRemove = async (internshipId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/saved/${internshipId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error(data.message || "Application Error");
      }

      setSaved((preSaved) => {
        return preSaved.filter((item) => item.internship._id !== internshipId);
      });
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  const handleApplication = async (internshipId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          internshipId: internshipId,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Application Failed");
      }

      navigate("/application-success");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="saved-container">
      <div className="saved-header">
        <div>
          <h1>Saved Internships</h1>
          <p>Your bookmarked opportunities, all in one place.</p>
        </div>

        <span className="saved-count">
          {saved.filter((item) => item.internship).length} Saved
        </span>
      </div>

      <div className="saved-grid">
        {saved.map((item) => {
          if (!item.internship) {
            return null;
          }

          return (
            <div className="saved-card" key={item._id}>
              <h2>{item.internship.title}</h2>

              <p className="saved-company">{item.internship.company}</p>

              <div className="saved-details">
                <p>📍 {item.internship.location}</p>
                <p>💰 Stipend: ₹{item.internship.stipend}</p>
                <p>🕒 Duration: {item.internship.duration}</p>
              </div>

              <div className="saved-actions">
                <button
                  className="saved-apply-btn"
                  onClick={() => handleApplication(item.internship._id)}
                >
                  Apply Now
                </button>

                <button
                  className="saved-remove-btn"
                  onClick={() => handleRemove(item.internship._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SavedInternship;
