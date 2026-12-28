
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  // Logout function
  const handleLogout = async () => {
    try {
      const response = await fetch("http://localhost:5000/logout", {
        method: "POST",
        credentials: "include",
      });

      const data = await response.json();

      if (response.ok) {
        alert("Logged out successfully!");
        navigate("/login");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log("Logout error:", error);
      alert("Something went wrong during logout.");
    }
  };

  return (
    <div className="sidebar">

      <div className="sideLinks">

        <NavLink to="/dashboard" className="sideLink">
          <i className="fa-solid fa-house"></i>
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/profile" className="sideLink">
          <i className="fa-regular fa-user"></i>
          <span>My Profile</span>
        </NavLink>

      </div>

      <button
        className="logoutButton"
        onClick={handleLogout}
      >
        <i className="fa-solid fa-right-from-bracket"></i>
        <span>Logout</span>
      </button>

    </div>
  );
}

export default Sidebar;
