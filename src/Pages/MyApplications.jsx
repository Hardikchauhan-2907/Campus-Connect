import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/MyApplications.css"
import API_URL from "../confg/api";

const MyApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const myApplications = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `${API_URL}/api/applications/my`,
          {
            method: "GET",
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
          throw new Error(data.message || "Application Failed");
        }

        console.log("API DATA:", data);
        console.log("APPLICATIONS:", data.applications);
        setApplications(data.myApplication);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    myApplications();
  }, [navigate]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  if (applications.length === 0) {
    return <p>You haven't applied for any internships yet.</p>;
  }

  return (
    <div className="applications-container">
      <h1>My Applications</h1>

      {applications.map((application) => {
        if(!application.internship){
          return null;
        }
        return (
          <div className="application-card" key={application._id}>
            <div className="application-info">
              <h2>{application.internship.title}</h2>
              <p>{application.internship.company}</p>
              <p>{application.internship.location}</p>
            </div>

            <div className="application-footer">
              <span
                className={`status-badge ${application.status.toLowerCase()}`}
              >
                {application.status}
              </span>

              <p>
                Applied On:{" "}
                {new Date(application.createdAt).toLocaleDateString("en-IN")}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default MyApplications;
