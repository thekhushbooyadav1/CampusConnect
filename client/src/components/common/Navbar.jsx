import { useState, useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Check login status
  const checkLoginStatus = () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    setIsLoggedIn(!!token);
  };

  useEffect(() => {
    checkLoginStatus();

    // Listen for login/logout updates
    window.addEventListener("storage", checkLoginStatus);
    window.addEventListener("authChanged", checkLoginStatus);

    return () => {
      window.removeEventListener("storage", checkLoginStatus);
      window.removeEventListener("authChanged", checkLoginStatus);
    };
  }, [location.pathname]);

  const navClass = ({ isActive }) =>
    `nav-link ${isActive ? "active" : ""}`;

  const closeMenu = () => setMenuOpen(false);

  // Logout functionality
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("student");

    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("student");

    setIsLoggedIn(false);
    closeMenu();

    window.dispatchEvent(new Event("authChanged"));

    navigate("/");
  };

  return (
    <>
      <style>{`

        .navbar {
          position: sticky;
          top: 0;
          z-index: 1000;
          width: 100%;
          background: rgba(255, 255, 255, 0.94);
          backdrop-filter: blur(15px);
          border-bottom: 1px solid #eeeef5;
        }

        .navbar-container {
          max-width: 1440px;
          min-height: 78px;
          margin: auto;
          padding: 0 7%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 23px;
          font-weight: 800;
          letter-spacing: -0.8px;
          color: #272443;
          white-space: nowrap;
        }

        .logo-icon {
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          color: white;
          font-size: 18px;
          background: linear-gradient(135deg, #4169f5, #8950e8);
          box-shadow: 0 5px 15px #6954e544;
        }

        .logo-highlight {
          color: #6652d6;
        }

        .navbar-links {
          display: flex;
          align-items: center;
          gap: 27px;
        }

        .nav-link {
          position: relative;
          padding: 9px 0;
          color: #68697d;
          font-size: 14px;
          font-weight: 600;
          transition: .25s ease;
          white-space: nowrap;
        }

        .nav-link:hover,
        .nav-link.active {
          color: #6652d6;
        }

        .nav-link.active::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 100%;
          height: 2px;
          border-radius: 5px;
          background: #6652d6;
        }

        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .login-btn {
          padding: 10px 17px;
          color: #6652d6;
          font-size: 14px;
          font-weight: 700;
          border-radius: 9px;
          transition: .25s;
        }

        .login-btn:hover {
          background: #f2efff;
        }

        .signup-btn {
          padding: 11px 20px;
          color: white;
          font-size: 14px;
          font-weight: 700;
          border-radius: 10px;
          background: linear-gradient(110deg, #4169f5, #8950e8);
          box-shadow: 0 6px 16px #6954e533;
          transition: .25s;
        }

        .signup-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 9px 20px #6954e555;
        }

        /* LOGOUT BUTTON */

        .logout-btn {
          padding: 11px 20px;
          color: white;
          font-size: 14px;
          font-weight: 700;
          border: none;
          border-radius: 10px;
          background: linear-gradient(110deg, #4169f5, #8950e8);
          box-shadow: 0 6px 16px #6954e533;
          cursor: pointer;
          transition: .25s;
        }

        .logout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 9px 20px #6954e555;
        }

        .menu-toggle {
          display: none;
          width: 42px;
          height: 42px;
          border: 1px solid #e9e7f4;
          border-radius: 10px;
          background: white;
          color: #5143b5;
          font-size: 23px;
          cursor: pointer;
        }

        .mobile-menu {
          display: none;
        }

        @media (max-width: 1050px) {

          .navbar-container {
            padding: 0 4%;
          }

          .navbar-links {
            gap: 17px;
          }

          .nav-link {
            font-size: 13px;
          }

        }

        @media (max-width: 850px) {

          .navbar-links,
          .navbar-actions {
            display: none;
          }

          .menu-toggle {
            display: grid;
            place-items: center;
          }

          .mobile-menu {
            display: flex;
            flex-direction: column;
            gap: 5px;
            padding: 15px 6% 22px;
            border-top: 1px solid #eeeef5;
            background: white;
            animation: menuAppear .2s ease;
          }

          .mobile-menu .nav-link {
            padding: 12px;
            border-radius: 9px;
          }

          .mobile-menu .nav-link.active::after {
            display: none;
          }

          .mobile-menu .nav-link.active {
            background: #f2efff;
          }

          .mobile-actions {
            display: flex;
            gap: 12px;
            margin-top: 12px;
          }

          .mobile-actions a,
          .mobile-actions button {
            flex: 1;
            text-align: center;
          }

        }

        @keyframes menuAppear {
          from {
            opacity: 0;
            transform: translateY(-8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 400px) {

          .navbar-container {
            min-height: 70px;
            padding: 0 18px;
          }

          .navbar-logo {
            font-size: 20px;
          }

          .logo-icon {
            width: 35px;
            height: 35px;
          }

        }

      `}</style>

      <nav className="navbar">

        <div className="navbar-container">

          {/* LOGO */}

          <Link to="/" className="navbar-logo" onClick={closeMenu}>

            <span className="logo-icon">C</span>

            <span>
              Campus<span className="logo-highlight">Connect</span>
            </span>

          </Link>

          {/* DESKTOP NAVIGATION */}

          <div className="navbar-links">

            <NavLink to="/" end className={navClass}>
              Home
            </NavLink>

            <NavLink to="/opportunities" className={navClass}>
              Opportunities
            </NavLink>

            <NavLink to="/dashboard" className={navClass}>
              Dashboard
            </NavLink>

            <NavLink to="/savedOpportunities" className={navClass}>
              Saved
            </NavLink>

            <NavLink to="/application-tracker" className={navClass}>
              Applications
            </NavLink>

            <NavLink to="/profile" className={navClass}>
              Profile
            </NavLink>

          </div>

          {/* DESKTOP AUTH BUTTONS */}

          <div className="navbar-actions">

            {isLoggedIn ? (

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout ↗
              </button>

            ) : (

              <>
                <Link to="/login" className="login-btn">
                  Login
                </Link>

                <Link to="/signup" className="signup-btn">
                  Signup →
                </Link>
              </>

            )}

          </div>

          {/* MOBILE MENU BUTTON */}

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

        </div>

        {/* MOBILE NAVIGATION */}

        {menuOpen && (

          <div className="mobile-menu">

            <NavLink to="/" end className={navClass} onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/opportunities" className={navClass} onClick={closeMenu}>
              Opportunities
            </NavLink>

            <NavLink to="/dashboard" className={navClass} onClick={closeMenu}>
              Dashboard
            </NavLink>

            <NavLink to="/savedOpportunities" className={navClass} onClick={closeMenu}>
              Saved Opportunities
            </NavLink>

            <NavLink to="/application-tracker" className={navClass} onClick={closeMenu}>
              Applications
            </NavLink>

            <NavLink to="/profile" className={navClass} onClick={closeMenu}>
              Profile
            </NavLink>

            <div className="mobile-actions">

              {isLoggedIn ? (

                <button
                  className="logout-btn"
                  onClick={handleLogout}
                >
                  Logout ↗
                </button>

              ) : (

                <>
                  <Link
                    to="/login"
                    className="login-btn"
                    onClick={closeMenu}
                  >
                    Login
                  </Link>

                  <Link
                    to="/signup"
                    className="signup-btn"
                    onClick={closeMenu}
                  >
                    Get Started →
                  </Link>
                </>

              )}

            </div>

          </div>

        )}

      </nav>
    </>
  );
}

export default Navbar;