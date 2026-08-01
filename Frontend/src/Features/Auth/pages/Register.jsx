import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AnimatedCompass from "./AnimatedCompass"; 
import "../../Auth/auth.style.scss";
import "../../../styles/button.scss";

const Register = () => {
  const [username, setusername] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const { loading, handleRegister } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleRegister({
      username,
      email,
      password,
    });

    navigate("/");
  };

  if (loading) {
    return (
      <main>
        <h1>Loading...</h1>
      </main>
    );
  }

  return (
    <main className="login-page">

      {/* Left Side */}

      <section className="login-left">
        <AnimatedCompass />
      </section>

      {/* Right Side */}

      <section className="login-right">

        <div className="form-container">

          <h1>Create Account 🚀</h1>

          <p className="subtitle">
            Start your AI-powered interview preparation journey.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label htmlFor="username">Username</label>
              <input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setusername(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setemail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setpassword(e.target.value)}
              />
            </div>

            <button className="button primary-button">
              Create Account →
            </button>

          </form>

          <p className="register-link">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </p>

        </div>

      </section>

    </main>
  );
};

export default Register;