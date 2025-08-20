import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./login.css";
import logo from "../../assets/logo.png";

const Login = () => {
  const [signState, setSignState] = useState("Sign In");
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup, loginWithGoogle } = useAuth();

  // If redirected from a protected route, go back there after login
  const from = location.state?.from?.pathname || "/";

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (signState === "Sign In") {
        await login(formData.email, formData.password);
        navigate(from, { replace: true });
      } else {
        await signup(formData.email, formData.password);
        setSignState("Sign In");
        setError("Account created successfully! Please sign in.");
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");
    }
  };

  const handleGoogle = async () => {
    setError("");
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || "Google sign-in failed.");
    }
  };

  return (
    <div className="login">
      <img src={logo} alt="logo" className="login-logo" />
      <div className="login-form">
        <h1>{signState}</h1>

        <form onSubmit={handleSubmit}>
          {signState === "Sign Up" && (
            <input
              type="text"
              placeholder="Your Name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
            />
          )}

          <input
            type="email"
            placeholder="Email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          {error && <p style={{ color: "red", fontSize: 14 }}>{error}</p>}

          <button type="submit" className="login-btn">
            {signState}
          </button>

          {/* --- Google Sign-In Button --- */}
          <button
            type="button"
            className="login-btn google-btn"
            onClick={handleGoogle}
            style={{ marginTop: 8 }}
          >
            Continue with Google
          </button>

          <div className="form-help">
            <label className="remember">
              <input type="checkbox" className="checkbox" />
              <span>Remember Me</span>
            </label>
            <p>Need Help</p>
          </div>
        </form>

        <div className="form-switch">
          {signState === "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span onClick={() => setSignState("Sign Up")}>Sign up Now</span>
            </p>
          ) : (
            <p>
              Already have Account?{" "}
              <span onClick={() => setSignState("Sign In")}>Sign In Now</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
