import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../css/StudentDashboard.css";
import API_URL from "../confg/api";

const StudentDashboard = ({ handleLogOut }) => {
  const navigate = useNavigate();
  const [saved, setSaved] = useState([]);
  const [applications, setApplications] = useState([]);
  const [internships, setInternships] = useState([]);
  const [error, setError] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    handleLogOut();

    navigate("/login");
  };

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(`${API_URL}/api/auth/me`, {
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
          }
          throw new Error(data.message || "Failed to fetch user");
        }

        setUser(data.user);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  useEffect(() => {
    const savedInternship = async () => {
      try {
        // if(!savedinternship.internship){
        //   return;
        // }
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
        console.log("FULL API RESPONSE:", data);
console.log("SAVED FROM API:", data.savedinternship);
console.log("SAVED LENGTH:", data.savedinternship.length);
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

  if (!user) {
    return <p>User not found. Please login again.</p>;
  }

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <h2 className="logo">CampusConnect</h2>

        <nav className="sidebar-nav">
          <a href="/dashboard" className="active">
            Dashboard
          </a>
          <a href="/internships">Browse Internships</a>
          <a href="/saved">Saved Internships</a>
          <a href="/applications">My Applications</a>
          <a href="/profile">My Profile</a>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="dashboard-header">
          <div>
            <h1>Welcome back, {user.name}!</h1>
            <p>Find your next opportunity with CampusConnect.</p>
          </div>

          <div className="user-info">
            <span>{user.email}</span>
          </div>
        </header>

        {/* DASHBOARD CARDS */}
        <section className="dashboard-cards">
          <div className="dashboard-card">
            <div style={{ display: "flex" }}>
              <div>
                <h3>Available Internships</h3>
                <h2>{internships.length}</h2>
                <p>Explore opportunities</p>
              </div>
              <div style={{ width: "50%" }}>
                <button
                  style={{
                    borderRadius: "10px",
                    height: "50%",
                    width: "30%",
                    marginLeft: "135%",
                    backgroundColor: "rgb(83, 155, 179)",
                  }}
                  onClick={()=> navigate("/internships")}
                >
                  Explore
                </button> 
              </div>
            </div>
          </div>

          <div className="dashboard-cards1">
            <div className="dashboard-card1" onDoubleClick={() => navigate("/saved")}>
              <h3>Saved Internships</h3>
              <h2>{saved.length}</h2>
              <p>Your bookmarked internships</p>
            </div>

            <div className="dashboard-card1" onDoubleClick={() => navigate("/applications")}>
              <h3>My Applications</h3>
              <h2>{applications.length}</h2>
              <p>Track your applications</p>
            </div>
          </div>
        </section>

        <section className="dashboard-welcome">
          <h2>Start exploring opportunities!</h2>
          <p>
            Discover internships, save your favourites and track your
            applications in one place.
          </p>
        </section>
      </main>
    </div>
  );
};

export default StudentDashboard;
