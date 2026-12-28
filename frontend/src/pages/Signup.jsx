
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup function
  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/signup", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          firstName,
          lastName,
          userName,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Account created successfully!");
        navigate("/dashboard");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log("Signup error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="authPage">
      <div className="authCard">
        <div className="authIcon">
          <i className="fa-solid fa-user-plus"></i>
        </div>

        <h2>Create Account</h2>

        <p className="authSubtitle">
          Join AuthFlow and get started today.
        </p>

        <form className="authForm" onSubmit={handleSignup}>
          <div className="nameFields">
            <div className="authInput">
              <i className="fa-regular fa-user"></i>
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>

            <div className="authInput">
              <i className="fa-regular fa-user"></i>
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="authInput">
            <i className="fa-solid fa-at"></i>
            <input
              type="text"
              name="userName"
              placeholder="Enter Username"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
          </div>

          <div className="authInput">
            <i className="fa-regular fa-envelope"></i>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              autoComplete="off"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="authInput">
            <i className="fa-solid fa-lock"></i>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter Password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <i
              className={`fa-regular ${showPassword ? "fa-eye-slash" : "fa-eye"} passwordToggle`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          <button type="submit" className="authButton">
            Create Account
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <div className="authFooter">
          <span>Already have an account?</span>
          <Link to="/login">Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Signup;
