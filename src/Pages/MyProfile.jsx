import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/MyProfile.css"
import API_URL from "../confg/api";

const MyProfile = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

  const [resumeFile, setResumeFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [resumeMessage, setResumeMessage] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    college: "",
    branch: "",
    year: "",
    skills: "",
    bio: "",
  });

  useEffect(() => {
    const mydetails = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/api/students/me`, {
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
          throw new Error(data.message || "Details Fetching Failed");
        }
        console.log("Api data", data);
        setProfile(data.details);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    mydetails();
  }, [navigate]);

  const handleUpdate = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`${API_URL}/api/students/me`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          phone: formData.phone,
          college: formData.college,
          branch: formData.branch,
          year: formData.year,
          skills: formData.skills.split(",").map((item) => item.trim()),
          bio: formData.bio,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error(data.message || "Updation Failed");
      }

      setProfile(data.updatedetails);
      setIsEditing(false);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateResume = async () => {
    try {
      if (!resumeFile) {
        setError(" Please Select a Resume First");
        return;
      }
            setUploading(true);
      const formData = new FormData();
      formData.append("resume", resumeFile);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/students/me/resume`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Resume Upload Failed");
      }

      setProfile((prev) => ({
        ...prev,
        resume: data.resume,
      }));

      setError("");
      setResumeFile(null);
    } catch (error) {
      console.error(error);
      setError(error.message);
    } finally {
      setUploading(false);
    }
  };

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;

  if (!profile) return <p>Profile not found</p>;

  return isEditing ? (
  <div className="profile-container">
    <div className="profile-card">
      <h2>Edit Profile</h2>

      <div className="profile-form">
        <label>College</label>
        <input
          type="text"
          value={formData.college}
          onChange={(e) =>
            setFormData({ ...formData, college: e.target.value })
          }
        />

        <label>Branch</label>
        <input
          type="text"
          value={formData.branch}
          onChange={(e) =>
            setFormData({ ...formData, branch: e.target.value })
          }
        />

        <label>Phone</label>
        <input
          type="text"
          value={formData.phone}
          onChange={(e) =>
            setFormData({ ...formData, phone: e.target.value })
          }
        />

        <label>Year</label>
        <input
          type="text"
          value={formData.year}
          onChange={(e) =>
            setFormData({ ...formData, year: e.target.value })
          }
        />

        <label>Skills</label>
        <input
          type="text"
          value={formData.skills}
          onChange={(e) =>
            setFormData({ ...formData, skills: e.target.value })
          }
        />

        <label>Bio</label>
        <textarea
          value={formData.bio}
          onChange={(e) =>
            setFormData({ ...formData, bio: e.target.value })
          }
        />
      </div>

      <div className="profile-actions">
        <button className="save-profile-btn" onClick={handleUpdate}>
          Save Changes
        </button>
        <button
          className="cancel-profile-btn"
          onClick={() => setIsEditing(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
) : (
  <div className="profile-container">
    <div className="profile-card">

      <div className="profile-header">
        <div className="profile-avatar">
          {profile.student.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h1>{profile.student.name}</h1>
          <p>{profile.student.email}</p>
          <span className="profile-role">Student</span>
        </div>
      </div>

      <div className="profile-section">
        <h3>Academic Details</h3>

        <div className="profile-details-grid">
          <div className="profile-detail">
            <span>College</span>
            <p>{profile.college || "Not added"}</p>
          </div>

          <div className="profile-detail">
            <span>Branch</span>
            <p>{profile.branch || "Not added"}</p>
          </div>

          <div className="profile-detail">
            <span>Year</span>
            <p>{profile.year || "Not added"}</p>
          </div>

          <div className="profile-detail">
            <span>Phone</span>
            <p>{profile.phone || "Not added"}</p>
          </div>
        </div>
      </div>

      <div className="profile-section">
        <h3>Skills</h3>

        <div className="profile-skills">
          {profile.skills.map((item, index) => (
            <span key={index}>{item}</span>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h3>About Me</h3>
        <p className="profile-bio">{profile.bio || "No bio added yet."}</p>
      </div>

      <div className="profile-section resume-section">
        <h3>My Resume</h3>

        <input
          type="file"
          accept=".pdf,application/pdf"
          onChange={(e) => setResumeFile(e.target.files[0])}
        />

        <button
          className="upload-resume-btn"
          onClick={handleUpdateResume}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload Resume"}
        </button>

        {resumeMessage && <p>{resumeMessage}</p>}

        {profile.resume && (
          <a href={profile.resume} target="_blank" rel="noreferrer" className="view">
            View / Download Resume
          </a>
        )}
      </div>

      <button
        className="edit-profile-btn"
        onClick={() => {
          setFormData({
            phone: profile.phone || "",
            college: profile.college || "",
            branch: profile.branch || "",
            year: profile.year || "",
            skills: profile.skills.join(", "),
            bio: profile.bio || "",
          });
          setIsEditing(true);
        }}
      >
        Edit Profile
      </button>

    </div>
  </div>
);
};

export default MyProfile;
