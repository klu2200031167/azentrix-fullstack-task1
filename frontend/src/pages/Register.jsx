
import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(formData.password)) {
      alert(
        "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, one number and one special character."
      );
      return;
    }

    try {

      const response = await axios.post(
        'http://localhost:5000/api/auth/register',
        formData
      );

      alert(response.data.message);

      setFormData({
        name: '',
        email: '',
        password: ''
      });

      navigate('/login');

    } catch (error) {

      if (error.response) {
        alert(error.response.data.message);
      } else {
        alert('Cannot connect to backend server');
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <h1>Register</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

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

          <p
            style={{
              fontSize: "12px",
              color: "gray",
              textAlign: "left",
              marginTop: "5px"
            }}
          >
            Password must contain:
            <br />
            • Minimum 8 characters
            <br />
            • One uppercase letter
            <br />
            • One lowercase letter
            <br />
            • One number
            <br />
            • One special character
          </p>

          <button type="submit">
            Register
          </button>

        </form>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

