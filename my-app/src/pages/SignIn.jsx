import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function SignIn() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignIn = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await response.json();
      console.log("Login success:", data);

      localStorage.setItem("userRole", data.role);
      localStorage.setItem("userEmail", data.email);
      
      localStorage.setItem("loginTime", Date.now());

      if (data.role === "admin") navigate("/admin");
      else if (data.role === "analyst") navigate("/analyst");
      else if (data.role === "observer") navigate("/observer");
      else navigate("/citizen");
    } catch (error) {
      console.error(error);
      alert("Login failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-title">Secure Sign In</div>

          <input
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <button
            className="btn-primary full-btn"
            onClick={handleSignIn}
          >
            Secure Sign In
          </button>
        </div>
      </div>
    </>
  );
}