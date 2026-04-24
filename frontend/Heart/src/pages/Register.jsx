import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  .ht-reg-bg {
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

  .ht-reg-bg::before {
    content: '';
    position: absolute;
    width: 500px; height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(6,182,212,0.06) 0%, transparent 70%);
    top: -120px; right: -120px;
    pointer-events: none;
  }

  .ht-reg-bg::after {
    content: '';
    position: absolute;
    width: 400px; height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
    bottom: -80px; left: -80px;
    pointer-events: none;
  }

  .ht-reg-card {
    position: relative;
    z-index: 1;
    background: #0f1629;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 20px;
    padding: 44px 40px;
    width: 340px;
    color: #e2e8f0;
  }

  .ht-reg-logo {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 28px;
  }

  .ht-reg-logo-dot {
    width: 9px; height: 9px;
    background: #6366f1;
    border-radius: 50%;
    animation: htregpulse 2s infinite;
  }

  @keyframes htregpulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.4; transform:scale(1.5); }
  }

  .ht-reg-logo-text {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.3px;
    color: #f1f5f9;
  }

  .ht-reg-heading {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.4px;
    color: #f1f5f9;
    margin: 0 0 6px;
  }

  .ht-reg-sub {
    font-size: 13px;
    color: #475569;
    margin: 0 0 28px;
    font-family: 'DM Mono', monospace;
  }

  .ht-reg-field { margin-bottom: 18px; }

  .ht-reg-label {
    font-size: 11px;
    font-weight: 500;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    color: #475569;
    margin-bottom: 6px;
    display: block;
  }

  .ht-reg-input {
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

  .ht-reg-input::placeholder { color: #334155; }

  .ht-reg-input:focus {
    border-color: rgba(99,102,241,0.5);
    background: rgba(99,102,241,0.04);
  }

  .ht-reg-btn {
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

  .ht-reg-btn:hover { background: #5254cc; transform: translateY(-1px); }
  .ht-reg-btn:active { transform: translateY(0); }
  .ht-reg-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }

  .ht-reg-divider {
    height: 1px;
    background: rgba(255,255,255,0.05);
    margin: 24px 0;
  }

  .ht-reg-footer {
    font-size: 13px;
    color: #475569;
    text-align: center;
  }

  .ht-reg-link {
    color: #6366f1;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.15s;
  }

  .ht-reg-link:hover { color: #818cf8; }

  .ht-reg-error {
    background: rgba(239,68,68,0.08);
    border: 1px solid rgba(239,68,68,0.15);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
    color: #f87171;
    margin-bottom: 18px;
    text-align: center;
  }

  .ht-reg-success {
    background: rgba(16,185,129,0.08);
    border: 1px solid rgba(16,185,129,0.15);
    border-radius: 8px;
    padding: 10px 14px;
    font-size: 13px;
    color: #34d399;
    margin-bottom: 18px;
    text-align: center;
  }
`;

export default function Register() {
  const [data, setData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/auth/register", data);
      setSuccess(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1200);
    } catch {
      setError("Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === "Enter") handleRegister();
  };

  return (
    <>
      <style>{css}</style>
      <div className="ht-reg-bg">
        <div className="ht-reg-card">

          <div className="ht-reg-logo">
            <div className="ht-reg-logo-dot" />
            <span className="ht-reg-logo-text">HeartTrack</span>
          </div>

          <h1 className="ht-reg-heading">Create account</h1>
          <p className="ht-reg-sub">Start tracking your health today</p>

          {error && <div className="ht-reg-error">{error}</div>}
          {success && <div className="ht-reg-success">Account created! Redirecting...</div>}

          <div className="ht-reg-field">
            <label className="ht-reg-label">Full Name</label>
            <input
              className="ht-reg-input"
              placeholder="John Doe"
              type="text"
              onChange={(e) => setData({ ...data, name: e.target.value })}
              onKeyDown={handleKey}
            />
          </div>

          <div className="ht-reg-field">
            <label className="ht-reg-label">Email</label>
            <input
              className="ht-reg-input"
              placeholder="you@example.com"
              type="email"
              onChange={(e) => setData({ ...data, email: e.target.value })}
              onKeyDown={handleKey}
            />
          </div>

          <div className="ht-reg-field">
            <label className="ht-reg-label">Password</label>
            <input
              className="ht-reg-input"
              placeholder="••••••••"
              type="password"
              onChange={(e) => setData({ ...data, password: e.target.value })}
              onKeyDown={handleKey}
            />
          </div>

          <button
            className="ht-reg-btn"
            onClick={handleRegister}
            disabled={loading || success}
          >
            {loading ? "Creating account..." : "Create account →"}
          </button>

          <div className="ht-reg-divider" />

          <div className="ht-reg-footer">
            Already have an account?{" "}
            <Link to="/" className="ht-reg-link">
              Sign in
            </Link>
          </div>

        </div>
      </div>
    </>
  );
}