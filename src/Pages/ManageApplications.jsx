import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ManageApplication.css";
import API_URL from "../confg/api";

const ManageApplications = () => {
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const manage = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `${API_URL}/api/admin/applications`,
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
          throw new Error(data.message || "Fetching Failed");
        }
        console.log("API Data: ", data);
        setApplications(data.applications);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    manage();
  }, [navigate]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  const handleStatusChange = async (applicationId, newStatus) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/applications/${applicationId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            status: newStatus,
          }),
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Status update failed");
      }

      setApplications((prev) => {
        return prev.map((application) =>
          application._id === applicationId
            ? { ...application, status: newStatus }
            : application,
        );
      });
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  };

  return (
  <div className="manage-applications-page">
    <div className="manage-applications-header">
      <div>
        <h1>Manage Applications</h1>
        <p>Review student applications and update their status.</p>
      </div>

      <div className="application-count">
        Total Applications: {applications.length}
      </div>
    </div>

    {applications.length === 0 ? (
      <div className="applications-empty">
        No Applications Found.
      </div>
    ) : (
      <div className="applications-list">
        {applications.map((application) => {
          if (!application.student || !application.internship) {
            return null;
          }

          return (
            <div className="admin-application-card" key={application._id}>
              <div className="admin-application-top">
                <div>
                  <span className="application-label">STUDENT</span>
                  <h3>{application.student.name}</h3>
                  <p>{application.student.email}</p>
                </div>

                <span
                  className={`admin-status-badge ${application.status.toLowerCase()}`}
                >
                  {application.status}
                </span>
              </div>

              <div className="admin-internship-info">
                <span className="application-label">INTERNSHIP DETAILS</span>
                <h3>{application.internship.title}</h3>
                <p>{application.internship.company}</p>
                <p>{application.internship.location}</p>
              </div>

              <div className="admin-application-footer">
                <div>
                  <span className="application-label">APPLIED ON</span>
                  <p>
                    {new Date(application.createdAt).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div className="status-control">
                  <label>Update Status</label>
                  <select
                    value={application.status}
                    onChange={(e) =>
                      handleStatusChange(application._id, e.target.value)
                    }
                  >
                    <option value="Applied">Applied</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Accepted">Accepted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    )}
  </div>
);
};

export default ManageApplications;
