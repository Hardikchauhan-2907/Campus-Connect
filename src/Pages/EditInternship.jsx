import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../css/InternshipForm.css";
import API_URL from "../confg/api";

const EditInternship = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    stipend: "",
    duration: "",
    skills: "",
    deadline: "",
    status: "Open",
  });
  const [loading,setLoading] = useState(true);
  const [error,setError] = useState("");

  useEffect(()=>{
    const getInternship = async () => {
        try{
            const token = localStorage.getItem("token");
            const response = await fetch(
                `${API_URL}/api/internships/${id}`,
                {
                    method:"GET",
                    headers:{
                        Authorization: `Bearer ${token}`
                    },
                }
            )
            const data = await response.json();
            if (!response.ok) {
        throw new Error(data.message || "Failed to fetch internship");
      }
            const internship = data.internship;
            setFormData({
        title: internship.title,
        company: internship.company,
        location: internship.location,
        description: internship.description,
        stipend: internship.stipend,
        duration: internship.duration,
        skills: internship.skills.join(", "),
        deadline: internship.deadline?.slice(0, 10) || "",
        status: internship.status,
      });


        }catch(error){
            console.error(error);
            setError(error.message);
        }finally{
            setLoading(false);
        }
    };
    getInternship();
  },[id]);

  if (loading) {
  return <p>Loading internship details...</p>;
}

if (error) {
  return <p>{error}</p>;
}

const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try{
        const token = localStorage.getItem("token");
    const response = await fetch(
        `${API_URL}/api/internships/${id}`,
        {
            method:"PATCH",
            headers:{
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body:JSON.stringify({
                ...formData,
                stipend: Number(formData.stipend),
                skills:formData.skills.split(",").map((skill)=>skill.trim()),
            }),
        }
    )
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || "Failed to update internship");
    }
    alert("Internship updated successfully");
    navigate("/admin-internships")
    }catch(error){
        console.error(error);
        setError(error.message);
    }finally{
        setLoading(false);
    }
  }
  return (
    <div className="internship-form-page">
    <div className="internship-form-container">
      <h1>Edit Internship</h1>
      <p className="form-subtitle">
        Update the internship details and save your changes.
      </p>

      {error && <p className="form-error">{error}</p>}

      <form className="internship-form" onSubmit={handleUpdate}>
        <label>Title</label>
        <input
          type="text"
          name="title"
          placeholder="Internship Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <label>Company</label>
        <input
          type="text"
          name="company"
          placeholder="Company"
          value={formData.company}
          onChange={handleChange}
          required
        />
        <label>Location</label>
        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <label>Description</label>
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <label>Stipend</label>
        <input
          type="number"
          name="stipend"
          placeholder="Stipend"
          value={formData.stipend}
          onChange={handleChange}
          required
        />
        <label>Duration</label>
        <input
          type="text"
          name="duration"
          placeholder="Duration"
          value={formData.duration}
          onChange={handleChange}
          required
        />
        <label>Skills</label>
        <input
          type="text"
          name="skills"
          placeholder="Skills (comma separated)"
          value={formData.skills}
          onChange={handleChange}
          required
        />
        <label>Deadline</label>
        <input
          type="date"
          name="deadline"
          value={formData.deadline}
          onChange={handleChange}
          required
        />
        <label>Status</label>
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          required
        >
          <option value="Open">Open</option>
          <option value="Close">Close</option>
        </select>
    
                <div className="form-actions">
          <button
            type="submit"
            className="form-submit-btn"
            disabled={loading}
          >
            {loading ? "Updating..." : "Update Internship"}
          </button>

          <button
            type="button"
            className="form-cancel-btn"
            onClick={() => navigate("/admin-internships")}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  </div>
  );
};

export default EditInternship;
