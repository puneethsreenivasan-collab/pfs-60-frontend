import React, { useState } from "react";
import "../styles/login.css";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  let navigate = useNavigate();

  let Users_url = "https://pfs-60-backend.onrender.com/users";

  // Submit form
  const handleSubmit = (x) => {
    x.preventDefault();
    axios
      .get(Users_url)
      .then((res) => {
        const users = res.data;
        const user = users.find((x) => x.Email === email && x.Password === password);
        if (user) {
          alert("Login successful");
          navigate("/");
          localStorage.setItem("user", JSON.stringify(user));
        }
        if (!user) {
          alert(" pls check your email and password");
        }
      })
      .catch((err) => {
        alert("");
      });
  };

  return (
    <div className="login-container">
      <form action="" onSubmit={handleSubmit} className=" login-form ">
        <label htmlFor=""> UserName</label>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <label htmlFor=""> Password</label>
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>

        <p>
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
