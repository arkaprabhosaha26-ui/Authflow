
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  // Get logged-in user
  const getUser = async () => {
    try {
      const response = await fetch("http://localhost:5000/me", {
        method: "GET",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok) {
        setUser(data.user);
      } else {
        alert("Please login first.");
        navigate("/login");
      }

    } catch (error) {
      console.log("Get user error:", error);
      alert("Unable to fetch user details.");
      navigate("/login");
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="dashboardPage">

      <Sidebar />

      <main className="dashboardMain">

        <h1>Dashboard</h1>

        <p className="dashboardSubtitle">
          Welcome back! Here's your overview.
        </p>

        <div className="welcomeBanner">
          <h2>
            Welcome Back{user ? `, ${user.firstName}` : ""}!
          </h2>

          <p>
            Manage your account and explore your dashboard.
          </p>
        </div>

        <div className="dashboardCards">

          <div className="dashboardCard">
            <i className="fa-regular fa-user"></i>
            <h3>My Profile</h3>
            <p>View and manage your personal information.</p>
          </div>

          <div className="dashboardCard">
            <i className="fa-solid fa-gear"></i>
            <h3>Account</h3>
            <p>Manage your account settings.</p>
          </div>

          <div className="dashboardCard">
            <i className="fa-solid fa-shield-halved"></i>
            <h3>Security</h3>
            <p>Your account is protected and secure.</p>
          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
