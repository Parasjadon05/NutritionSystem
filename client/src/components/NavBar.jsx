import React from "react";
import { useNavigate } from "react-router-dom";
import "./NavBar.css";

export default function NavBar({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await fetch('/auth/logout', { credentials: 'include' });
    window.location.href = '/';
  };

  return (
    <nav className="nav">
      <div className="brand" onClick={()=>navigate('/')}>NutritionAI</div>
      <div className="nav-right">
        {user ? (
          <>
            <span className="nav-user">{user.displayName}</span>
            <button className="nav-btn" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <a className="nav-cta" href="/auth/google">Sign in with Google</a>
        )}
      </div>
    </nav>
  );
}

