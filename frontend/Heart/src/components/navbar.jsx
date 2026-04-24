import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');

  .ht-nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 32px;
    height: 56px;
    background: #080c14;
    border-bottom: 1px solid rgba(255,255,255,0.05);
    font-family: 'DM Sans', sans-serif;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .ht-nav-logo {
    display: flex;
    align-items: center;
    gap: 8px;
    text-decoration: none;
  }

  .ht-nav-logo-dot {
    width: 8px; height: 8px;
    background: #6366f1;
    border-radius: 50%;
    animation: navpulse 2s infinite;
    flex-shrink: 0;
  }

  @keyframes navpulse {
    0%,100% { opacity:1; transform:scale(1); }
    50% { opacity:0.4; transform:scale(1.5); }
  }

  .ht-nav-logo-text {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: -0.2px;
    color: #f1f5f9;
  }

  .ht-nav-links {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .ht-nav-link {
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 8px;
    transition: color 0.15s, background 0.15s;
  }

  .ht-nav-link:hover {
    color: #94a3b8;
    background: rgba(255,255,255,0.04);
  }

  .ht-nav-logout {
    font-size: 13px;
    font-weight: 500;
    color: #475569;
    background: none;
    border: 1px solid rgba(255,255,255,0.07);
    border-radius: 8px;
    padding: 6px 14px;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: color 0.15s, border-color 0.15s, background 0.15s;
    margin-left: 4px;
  }

  .ht-nav-logout:hover {
    color: #f87171;
    border-color: rgba(239,68,68,0.25);
    background: rgba(239,68,68,0.05);
  }
`;

export default function Navbar() {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    setToken(localStorage.getItem("token"));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
    navigate("/");
  };

  return (
    <>
      <style>{css}</style>
      <nav className="ht-nav">
        <Link to={token ? "/dashboard" : "/"} className="ht-nav-logo">
          <div className="ht-nav-logo-dot" />
          <span className="ht-nav-logo-text">HeartTrack</span>
        </Link>

        <div className="ht-nav-links">
          {token ? (
            <>
              <Link to="/dashboard" className="ht-nav-link">
                Dashboard
              </Link>
              <button className="ht-nav-logout" onClick={handleLogout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="ht-nav-link">
                Sign in
              </Link>
              <Link to="/register" className="ht-nav-link">
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}