
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login function
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        credentials: "include",

        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful!");
        navigate("/dashboard");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="authPage">
      <div className="authCard loginCard">
        <div className="authIcon">
          <i className="fa-solid fa-shield-halved"></i>
        </div>

        <h2>Welcome Back</h2>

        <p className="authSubtitle">
          Login to continue to AuthFlow.
        </p>

        <form
          className="authForm"
          autoComplete="off"
          onSubmit={handleLogin}
        >
          <div className="authInput">
            <i className="fa-regular fa-envelope"></i>

            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              autoComplete="new-password"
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
              className={`fa-regular ${
                showPassword ? "fa-eye-slash" : "fa-eye"
              } passwordToggle`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>
          </div>

          <button type="submit" className="authButton">
            Login
            <i className="fa-solid fa-arrow-right"></i>
          </button>
        </form>

        <div className="authFooter">
          <span>Don't have an account?</span>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
