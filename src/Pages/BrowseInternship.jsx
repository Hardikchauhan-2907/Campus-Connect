import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Application_success from "./Application_success";
import "../css/BrowseInternships.css";
import API_URL from "../confg/api";

const BrowseInternship = () => {
  const navigate = useNavigate();
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchInternship = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/api/internships`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        console.log("API response: ", data);

        if (!response.ok) {
          if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            navigate("/login");
            return;
          }
          throw new Error(data.message || "Failed to fetch user");
        }

        setInternships(data.internships);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchInternship();
  }, [navigate]);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  const filteredInternship = internships.filter((internship) => {
    return (
      internship.title.toLowerCase().includes(search.toLowerCase()) ||
      internship.company.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleApplication = async (internshipId) => {
    try {
      const token = await localStorage.getItem("token");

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

  const handleSave = async (internshipId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/saved`, {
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
        throw new Error(data.message || "Application failed");
      }

      navigate("/saved");
    } catch (error) {
      console.error(error);
      alert(error.message);
    }
  };

  return (
    <div className="browse-container">
      <div className="nav">
        <div className="browse-header">
          <h1>Browse Internship</h1>
          <p>Discover opportunities and kickstart your career.</p>
        </div>
        <input
          className="search-input"
          type="text"
          placeholder="Search Internships or Companies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* {internships.map((internship)=>{
            <div key={internship._id}>
                <h2>{internship.title}</h2>
                <p>{internship.company}</p>
                <p>{internship.location}</p>
                <p>{internship.stipend}</p>
            </div>
        })} */}
      <div className="internship-grid">
        {filteredInternship.map((item) => {
          return (
            <div className="internship-card" key={item._id}>
              <h2>{item.title}</h2>
              <p className="company-name">{item.company}</p>
              <div className="internship-details">
                <p className="detail-item">{item.location}</p>
                <p className="detail-item">Stipend: ₹{item.stipend}</p>
                <p className="detail-item">Duration: {item.duration}</p>
              </div>

              <h4 className="skills-heading">Skills Required:</h4>
              <div className="skills-container">
                {item.skills.map((skill, index) => {
                  return <span key={index}>{skill}</span>;
                })}
              </div>

              <p className="deadline">
                Deadline: {new Date(item.deadline).toLocaleDateString("en-IN")}
              </p>

              <button
                className="apply-btn"
                onClick={() => {
                  handleApplication(item._id);
                }}
              >
                Apply Now
              </button>

              <button
                className="save-btn"
                onClick={() => {
                  handleSave(item._id);
                }}
              >
                Save Internship
              </button>
            </div>
          );
        })}

        {filteredInternship.length === 0 && <p>No Internship Found.</p>}
      </div>
    </div>
  );
};

export default BrowseInternship;
