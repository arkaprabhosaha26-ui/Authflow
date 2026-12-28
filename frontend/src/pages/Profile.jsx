
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import "./Profile.css";

function Profile() {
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
      console.log("Profile error:", error);
      alert("Unable to fetch profile details.");
      navigate("/login");
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <div className="profilePage">
      <Sidebar />

      <main className="profileMain">
        <h1>My Profile</h1>

        <p className="profileSubtitle">
          Manage your personal information.
        </p>

        <div className="profileCard">
          <div className="profileImage">
            <i className="fa-solid fa-user"></i>
          </div>

          <h2>
            {user ? `${user.firstName} ${user.lastName}` : "Loading..."}
          </h2>

          <p>
            {user ? user.email : ""}
          </p>

          <div className="profileDetails">
            <div>
              <span>First Name</span>
              <h3>{user ? user.firstName : "Loading..."}</h3>
            </div>

            <div>
              <span>Last Name</span>
              <h3>{user ? user.lastName : "Loading..."}</h3>
            </div>

            <div>
              <span>Username</span>
              <h3>{user ? `@${user.userName}` : "Loading..."}</h3>
            </div>

            <div>
              <span>Email Address</span>
              <h3>{user ? user.email : "Loading..."}</h3>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
