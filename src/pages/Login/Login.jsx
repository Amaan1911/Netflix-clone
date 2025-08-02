import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import "./login.css"
import logo from "../../assets/logo.png";

const Login = () => {
  const [signState, setSignState] = useState("Sign In")
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (signState === "Sign In") {
      const result = login(formData.username, formData.password);
      if (result.success) {
        navigate('/');
      } else {
        setError(result.message);
      }
    }
  };

  return (
    <div className="login">
      <img src={logo} alt="" className="login-logo" />
      <div className="login-form">
        <h1>{signState}</h1>

        <form onSubmit={handleSubmit}>
          {signState === "Sign Up" ? (
            <input 
              type="text" 
              placeholder="Your Name" 
              name="name"
              value={formData.name || ''}
              onChange={handleInputChange}
            />
          ) : (
            <></>
          )}

          <input 
            type="text" 
            placeholder="Username" 
            name="username"
            value={formData.username}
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
          
          {error && <p style={{ color: 'red', fontSize: '14px' }}>{error}</p>}
          
          <button type="submit" className="login-btn">
            {signState}
          </button>

          <div className="form-help">
            <div className="remember">
              <input type="checkbox" className="checkbox" />
              <label htmlFor="checkbox">Remember Me</label>
            </div>
            <p>Need Help</p>
          </div>
        </form>
        <div className="form-switch">
          {signState == "Sign In" ? (
            <p>
              New to Netflix?{" "}
              <span
                onClick={() => {
                  setSignState("Sign Up");
                }}
              >
                Sign up Now
              </span>
            </p>
          ) : (
            <p>
              Already have Account
              <span
                onClick={() => {
                  setSignState("Sign In");
                }}
              >
                Sign In Now
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login