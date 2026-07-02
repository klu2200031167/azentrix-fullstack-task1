import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Auth.css";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: localStorage.getItem("savedEmail") || "",
    password: ""
  });

  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      alert(response.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      if (rememberMe) {
        localStorage.setItem(
          "savedEmail",
          formData.email
        );
      } else {
        localStorage.removeItem("savedEmail");
      }

      navigate("/dashboard");

    } catch (error) {

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert("Cannot connect to backend server");
      }
    }
  };

  return (
    <div className="auth-container">

      <div className="auth-card">

        <h1>Login</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-start",
              gap: "8px",
              marginTop: "10px",
              marginBottom: "10px"
            }}
          >
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={() =>
                setRememberMe(!rememberMe)
              }
              style={{
                width: "18px",
                height: "18px",
                margin: 0
              }}
            />

            <label
              style={{
                margin: 0,
                fontSize: "14px",
                cursor: "pointer"
              }}
            >
              Remember Me
            </label>
          </div>

          <button type="submit">
            Login
          </button>

        </form>

        <p>
          Don't have an account?
          <Link to="/register">
            {" "}Register
          </Link>
        </p>

      </div>

    </div>
  );
}

export default Login;