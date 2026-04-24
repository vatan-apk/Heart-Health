import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  .ht-login-bg {
    min-height: 100vh;
    width: 100vw;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #080c14;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
  }

  .ht-login-bg::before {
    content: '';
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%);
    top: -100px;
    left: -100px;
    pointer-events: none;
  }

  .ht-login-bg::after {
    content: '';
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(6,182,212,0.05) 0%, transparent 70%);
    bottom: -80px;
    right: -80px;
    pointer-events: none;
  }

  .ht-login-card {
    position: relative;
    z-index: 1;
    background: #0f1629;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 44px 40px;
    width: 340px;
    color: #e2e8f0;
  }

  .ht-login-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }

  .ht-login-logo-dot {
    width: 9px; height: 9px;
    background: #6366f1;
    border-radius: 50%;
    animation: htpulse 2s infinite;
  }

  @keyframes htpulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.4; transform:scale(1.5); }
  }

  .ht-login-logo-text {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: #f1f5f9;
  }

  .ht-login-heading {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.4px;
    color: #f1f5f9;
    margin: 0 0 6px;
  }

  .ht-login-sub {
    font-size: 13px;
    color: #475569;
    margin: 0 0 28px;
    font-family: 'DM Mono', monospace;
  }

  .ht-login-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #475569;
    margin-bottom: 6px;
    display: block;
  }

  .ht-login-field {
    margin-bottom: 18px;
  }

  .ht-login-input {
    width: 100%;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 10px;
    padding: 12px 14px;
    color: #e2e8f0;
    font-size: 14px;
    font-family: 'DM Sans', sans-serif;
    outline: none;
    transition: border-color 0.2s, background 0.2s;
    box-sizing: border-box;
  }

  .ht-login-input::placeholder { color: #334155; }

  .ht-login-input:focus {
    border-color: rgba(99,102,241,0.5);
    background: rgba(99,102,241,0.04);
  }

  .ht-login-btn {
    width: 100%;
    padding: 13px;
    border-radius: 10px;
    border: none;
    background: #6366f1;
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    margin-top: 6px;
    transition: background 0.15s, transform 0.1s;
    letter-spacing: 0.1px;
  }

  .ht-login-btn:hover { background: #5254cc; transform: translateY(-1px); }
  .ht-login-btn:active { transform: translateY(0); }
  .ht-login-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .ht-login-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 24px 0;
  }

  .ht-login-footer {
    font-size: 13px;
    color: #475569;
    text-align: center;
  }

  .ht-login-link {
    color: #6366f1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.15s;
  }

  .ht-login-link:hover { color: #818cf8; }

  .ht-login-error {
    background: rgba(239,68,68,0.08);
    border: 1px solid rgba(239,68,68,0.15);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
    color: #f87171;
    margin-bottom: 18px;
    text-align: center;
  }
`;

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
      window.location.reload();
    } catch {
      setError("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleLogin();
  };

  return (
    <>
      <style>{css}</style>
      <div className="ht-login-bg">
        <div className="ht-login-card">

          <div className="ht-login-logo">
            <div className="ht-login-logo-dot" />
            <span className="ht-login-logo-text">HeartTrack</span>
          </div>

          <h1 className="ht-login-heading">Welcome back</h1>
          <p className="ht-login-sub">Sign in to your account</p>

          {error && <div className="ht-login-error">{error}</div>}

          <div className="ht-login-field">
            <label className="ht-login-label">Email</label>
            <input
              className="ht-login-input"
              placeholder="you@example.com"
              type="email"
              onChange={(e) => setData({ ...data, email: e.target.value })}
              onKeyDown={handleKey}
            />
          </div>

          <div className="ht-login-field">
            <label className="ht-login-label">Password</label>
            <input
              className="ht-login-input"
              placeholder="••••••••"
              type="password"
              onChange={(e) => setData({ ...data, password: e.target.value })}
              onKeyDown={handleKey}
            />
          </div>

          <button
            className="ht-login-btn"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in →"}
          </button>

          <div className="ht-login-divider" />

          <div className="ht-login-footer">
            New here?{" "}
            <Link to="/register" className="ht-login-link">
              Create account
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}