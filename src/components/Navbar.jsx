import React, { useState } from "react";
import { Link } from "react-router-dom";


const glassStyle = {
  background: "rgba(255, 255, 255, 0.8)",
  backdropFilter: "blur(10px)",
  WebkitBackdropFilter: "blur(10px)",
  borderBottom: "1px solid rgba(0,0,0,0.1)",
  zIndex: 1000
};

function Navbar() {
 const [isLoggedIn, setIsLoggedIn] = useState(
  localStorage.getItem("token") ? true : false
); // change to false to test
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowMenu(false);
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top" style={glassStyle}>
      <div className="container">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold text-success" to="/">
          <i className="bi bi-leaf-fill me-2"></i>NutriRoute
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">

          {/* CENTER LINKS */}
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <a className="nav-link px-3" href="#diet">Diet Planner</a>
            </li>
            <li className="nav-item">
              <a className="nav-link px-3" href="#menu">Healthy Menus</a>
            </li>
            <li className="nav-item">
              <Link className="nav-link px-3" to="/track-progress">
                Track Progress
              </Link>
            </li>
          </ul>

          {/* RIGHT SECTION */}
          <div className="d-flex align-items-center gap-3 position-relative">

            {/* Calories Badge */}
            <div className="bg-white border rounded-pill px-3 py-1 shadow-sm d-none d-md-block">
              <span className="text-muted small">Daily: </span>
              <span className="fw-bold text-success">1,200</span>
              <span className="text-muted small"> / 2,000 kcal</span>
            </div>

            {/* LOGIN / PROFILE */}
            {isLoggedIn ? (
              <>
                <img
                  src="https://i.pravatar.cc/150?u=nutri"
                  alt="user"
                  className="rounded-circle border border-2 border-success"
                  style={{
                    width: "40px",
                    height: "40px",
                    objectFit: "cover",
                    cursor: "pointer"
                  }}
                  onClick={toggleMenu}
                />

                {showMenu && (
                  <div
                    className="position-absolute bg-white shadow rounded p-2"
                    style={{ right: 0, top: "60px", width: "150px" }}
                  >
                    <Link
                      to="/profile"
                      className="dropdown-item"
                      onClick={() => setShowMenu(false)}
                    >
                      Profile
                    </Link>

                    <button
                      className="dropdown-item text-danger"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                className="btn btn-outline-success btn-sm rounded-pill px-3"
                to="/login"
              >
                Login
              </Link>
            )}

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;