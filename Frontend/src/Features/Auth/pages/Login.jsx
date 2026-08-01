import React, { useState } from "react";
import "../../Auth/auth.style.scss";
import "../../../styles/button.scss";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import AnimatedCompass from "./AnimatedCompass"; 

const Login = () => {
  const { loading, handleLogin } = useAuth();

  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    await handleLogin({
      email,
      password,
    });

    navigate("/");
  };

  if (loading) {
    return <main>Loading...</main>;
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

          <h1>Welcome Back 👋</h1>

          <p className="subtitle">
            Login to continue your interview journey.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                onChange={(e) => setemail(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>Password</label>

              <input
                type="password"
                placeholder="Enter your password"
                onChange={(e) => setpassword(e.target.value)}
              />
            </div>

            <button className="button primary-button">
              Login
            </button>

          </form>

          <p className="register-link">
            Don't have an account?{" "}
            <Link to="/register">Register</Link>
          </p>

        </div>

      </section>

    </main>
  );
};

export default Login;