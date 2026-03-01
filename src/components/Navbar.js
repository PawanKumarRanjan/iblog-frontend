"use client";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
    // Close the mobile menu after logout
    const navbarCollapse = document.getElementById("navbarNav");
    if (navbarCollapse && navbarCollapse.classList.contains("show")) {
      const bsCollapse = new window.bootstrap.Collapse(navbarCollapse);
      bsCollapse.hide();
    }
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{ backgroundColor: "#6366f1" }}
    >
      <div className="container">
        <Link to="/" className="navbar-brand text-white fw-bold fs-3">
          <i className="bi bi-journal-bookmark-fill me-2"></i>
          iBlog
        </Link>

        <button
          className="navbar-toggler border-0 p-2"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
          style={{
            boxShadow: "none",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            borderRadius: "8px",
          }}
        >
          <i className="bi bi-list text-white fs-4"></i>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <div className="navbar-nav ms-auto">
            {user ? (
              <>
                {/* User info - visible on mobile */}
                <div
                  className="navbar-text text-white d-lg-none px-3 py-2 mb-2 mt-3"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderRadius: "8px",
                  }}
                >
                  <div className="d-flex align-items-center">
                    <i className="bi bi-person-circle me-2 fs-5"></i>
                    <div>
                      <div className="fw-semibold">{user.email}</div>
                      <small className="opacity-75">Logged in</small>
                    </div>
                  </div>
                </div>

                {/* User info - visible on desktop */}
                <span className="navbar-text text-white me-3 d-none d-lg-flex align-items-center">
                  <i className="bi bi-person-circle me-2"></i>
                  Welcome, {user.email}
                </span>

                {/* Logout button */}
                <div className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-light fw-semibold w-100 d-lg-inline-block"
                    style={{ borderRadius: "8px" }}
                  >
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="nav-link text-white fw-semibold px-3 py-2 mb-2 mb-lg-0 me-lg-2"
                  style={{
                    borderRadius: "8px",
                    transition: "background-color 0.3s",
                  }}
                  onMouseOver={(e) =>
                    (e.target.style.backgroundColor =
                      "rgba(255, 255, 255, 0.1)")
                  }
                  onMouseOut={(e) =>
                    (e.target.style.backgroundColor = "transparent")
                  }
                >
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Login
                </Link>
                <div className="nav-item">
                  <Link
                    to="/signup"
                    className="btn btn-light fw-semibold w-100 d-lg-inline-block"
                    style={{ borderRadius: "8px" }}
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    Sign Up
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
