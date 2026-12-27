import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/ManageInternship.css"
import API_URL from "../confg/api";

const ManageInternship = () => {
  const [internships, setInternships] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const getinternships = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/api/internships`, {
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
        console.log("Api Data: ", data);
        setInternships(data.internships);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getinternships();
  }, [navigate]);
  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  const handleDelete = async (internshipId) => {
    try{
        const token = localStorage.getItem("token");
        const response = await fetch(
            `${API_URL}/api/internships/${internshipId}`,
            {
                method:"DELETE",
                headers:{
                    Authorization:`Bearer ${token}`,
                }
            }
        )
        const data = await response.json();
        if(!response.ok){
            throw new Error(data.message)
        };
        setInternships((prev)=>{
            return prev.filter((item)=>
                item._id !== internshipId
            )
        })
    }catch (error) {
        console.error(error);
        setError(error.message);
      }
  }


  return (
  <div className="manage-internship-container">
    <div className="manage-internship-header">
      <div>
        <h1>Manage Internships</h1>
        <p>Create, update and manage internship opportunities.</p>
      </div>

      <button
        className="add-internship-btn"
        onClick={() => navigate("/add-internship")}
      >
        + Add Internship
      </button>
    </div>

    <div className="manage-internship-grid">
      {internships.map((item) => (
        <div className="manage-internship-card" key={item._id}>
          <div className="manage-card-top">
            <div>
              <h2>{item.title}</h2>
              <p className="manage-company">{item.company}</p>
            </div>

            <span className={`internship-status ${item.status?.toLowerCase()}`}>
              {item.status}
            </span>
          </div>

          <div className="manage-internship-details">
            <p>
              <span>Location</span>
              {item.location}
            </p>
            <p>
              <span>Stipend</span>
              ₹{item.stipend}
            </p>
            <p>
              <span>Duration</span>
              {item.duration}
            </p>
          </div>

          <div className="manage-card-actions">
            <button
              className="edit-internship-btn"
              onClick={() => navigate(`/edit-internship/${item._id}`)}
            >
              Edit
            </button>

            <button
              className="delete-internship-btn"
              onClick={() => handleDelete(item._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {internships.length === 0 && (
        <div className="no-internships">
          <h2>No Internships Available</h2>
          <p>Start by adding your first internship opportunity.</p>
        </div>
      )}
    </div>
  </div>
);
};

export default ManageInternship;
