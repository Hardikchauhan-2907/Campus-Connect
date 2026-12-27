import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../css/AdminDashboard.css";
import AdminSidebar from "../Components/AdminSidebar.jsx";
import ReactECharts from "echarts-for-react";
import { color } from "echarts";
import API_URL from "../confg/api";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusAnalytics, setStatusAnalytics] = useState([]);
  const [monthAnalytics, setMonthAnalytics] = useState([]);
  const [internshipAnalytics, setInternshipAnalytics] = useState([]);

  useEffect(() => {
    const getStats = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `${API_URL}/api/admin/dashboard`,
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
        console.log("Api Data:", data);
        setStats(data);
      } catch (error) {
        console.error(error);
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    getStats();
  }, [navigate]);

  useEffect(() => {
    const getAnalytics = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await fetch(
          `${API_URL}/api/admin/analytics`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.message || "Analytics Fetch Failed");
        }

        console.log("Analytics Data:", data);

        setStatusAnalytics(data.statusAnalytics);
        setMonthAnalytics(data.monthAnalytics);
        setInternshipAnalytics(data.internshipAnalytics);
      } catch (error) {
        console.error(error);
        setError(error.message);
      }
    };
    getAnalytics();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  const statusChartOption = {
    title: {
      text: "Application Status",
      left: "center",
    },
    tooltip: {
      trigger: "item",
    },
    legend: {
      bottom: 0,
    },
    series: [{
      name: "Applicatons",
      type: "pie",
      radius: "60%",
      color: "red",
      data: statusAnalytics.map((item) => ({
        name: item._id,
        value: item.count,
      })),
    }],
  };

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const monthLabels = monthAnalytics.map((item) => {
    return `${monthNames[item._id.month - 1]} ${item._id.year}`;
  });
  const monthlyCounts = monthAnalytics.map((item) => item.count);
  console.log("Month Analytics:", monthAnalytics);
  console.log("Monthly Counts:", monthlyCounts);
  const monthChartOption = {
    title: {
      text: "Monthly Applications",
      left: "center",
    },
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: monthLabels,
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "Monthly",
        type: "line",
        data: monthlyCounts,
        smooth: true,
      },
    ],
  };

  const internshiptitle = internshipAnalytics.map((item) => item.title);
  const internshipCount = internshipAnalytics.map(
    (item) => item.totalApplications,
  );
  console.log("Internship Analytics:", internshipAnalytics);
  const internshipChartOption = {
    title: {
      text: "Internship Statistics",
      left: "center",
    },
    tooltip: {
      trigger: "axis",
    },
    xAxis: {
      type: "category",
      data: internshiptitle,
    },
    yAxis: {
      type: "value",
    },
    series: [
      {
        name: "Internship",
        type: "bar",
        data: internshipCount,
      },
    ],
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-dashboard">
        <h1>Admin Dashboard</h1>

        <div className="stats-container">
          <div className="stats-card">
            <h2>Total Students</h2>
            <p>{stats.totalStudents}</p>
          </div>

          <div className="stats-card">
            <h2>Open Internship</h2>
            <p>{stats.openInternship}</p>
          </div>

          <div className="stats-card">
            <h2>Pending Applications</h2>
            <p>{stats.pendingApplications}</p>
          </div>

          <div className="stats-card">
            <h2>Total Applications</h2>
            <p>{stats.totalApplications}</p>
          </div>

          <div className="stats-card">
            <h2>Total Internships</h2>
            <p>{stats.totalInternship}</p>
          </div>
        </div>

        <div className="charts-top">
          <div className="chart-card">
            <ReactECharts
              option={statusChartOption}
              style={{ height: "350px" }}
            />
          </div>

          <div className="chart-card">
            <ReactECharts
              option={monthChartOption}
              style={{ height: "350px" }}
            />
          </div>
        </div>

        <div className="chart-card chart-bottom">
          <ReactECharts
            option={internshipChartOption}
            style={{ height: "400px" }}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
