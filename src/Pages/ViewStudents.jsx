import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "../css/ViewStudents.css";
import API_URL from '../confg/api';

const ViewStudents = () => {
    const navigate = useNavigate();
    const [view, setView] = useState(null);
    const[error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const viewstudents = async () => {
            try{
                const token = localStorage.getItem("token");
                const response = await fetch(
                    `${API_URL}/api/admin/students`,
                    {
                        method:"GET",
                        headers:{
                            Authorization: `Bearer ${token}`
                        }
                    }
                )
                const data = await response.json();
                if(!response.ok){
                    if(response.status === 401){
                        localStorage.removeItem("token");
                        localStorage.removeItem("user");
                        navigate("/login");
                        return;
                    }
                    throw new Error(data.message || "Fetching students data Failed");
                }
                console.log("API Data: ", data);
                setView(data.students);
            }catch(error){
                console.error(error);
                setError(error.message);
            }finally{
                setLoading(false);
            }
        }
        viewstudents();
    },[navigate]);

    if(loading){
        return <p>Loading....</p>
    } if(error){
        return <p>{error}</p>
    }



 return (
  <div className="students-page">
    <div className="students-header">
      <div>
        <h1>Registered Students</h1>
        <p>Manage and view all registered students.</p>
      </div>

      <div className="students-count">
        Total Students: {view.length}
      </div>
    </div>

    {view.length === 0 ? (
      <div className="students-empty">
        No Students Found.
      </div>
    ) : (
      <div className="students-table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Email Address</th>
              <th>Role</th>
            </tr>
          </thead>

          <tbody>
            {view.map((student, index) => (
              <tr key={student._id}>
                <td>{index + 1}</td>
                <td className="student-name">{student.name}</td>
                <td>{student.email}</td>
                <td>
                  <span className="student-role">
                    {student.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </div>
);
}

export default ViewStudents
