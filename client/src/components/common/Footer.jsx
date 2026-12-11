import { Link } from "react-router-dom";

function Footer() {
  return (
    <>
      <style>{`

        .footer {
          background: #17172f;
          color: white;
          padding: 70px 7% 25px;
        }

        .footer-container {
          max-width: 1300px;
          margin: auto;
        }

        .footer-main {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: 45px;
          padding-bottom: 50px;
        }

        /* BRAND */

        .footer-brand {
          max-width: 320px;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 23px;
          font-weight: 800;
          color: white;
        }

        .footer-logo-icon {
          width: 40px;
          height: 40px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: linear-gradient(135deg, #4169f5, #8950e8);
          font-size: 18px;
        }

        .footer-logo-highlight {
          color: #a89aff;
        }

        .footer-description {
          margin-top: 20px;
          color: #a5a5bd;
          font-size: 14px;
          line-height: 1.9;
        }

        .footer-tagline {
          display: inline-block;
          margin-top: 20px;
          padding: 8px 13px;
          border: 1px solid #ffffff20;
          border-radius: 20px;
          color: #c5bbff;
          font-size: 12px;
        }

        /* FOOTER COLUMNS */

        .footer-column h3 {
          margin-bottom: 22px;
          color: white;
          font-size: 15px;
          font-weight: 750;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 13px;
        }

        .footer-links a {
          width: fit-content;
          color: #a5a5bd;
          font-size: 14px;
          transition: .25s ease;
        }

        .footer-links a:hover {
          color: #a89aff;
          transform: translateX(4px);
        }

        .footer-column p {
          color: #a5a5bd;
          font-size: 14px;
          line-height: 1.9;
        }

        /* BOTTOM */

        .footer-bottom {
          padding-top: 25px;
          border-top: 1px solid #ffffff18;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
        }

        .footer-bottom p {
          color: #88889f;
          font-size: 13px;
        }

        .footer-bottom span {
          color: #a89aff;
        }

        .footer-bottom-links {
          display: flex;
          gap: 22px;
        }

        .footer-bottom-links a {
          color: #a5a5bd;
          font-size: 13px;
          transition: .25s;
        }

        .footer-bottom-links a:hover {
          color: white;
        }

        /* RESPONSIVE */

        @media (max-width: 900px) {

          .footer-main {
            grid-template-columns: repeat(2, 1fr);
            gap: 40px;
          }

        }

        @media (max-width: 550px) {

          .footer {
            padding: 55px 22px 22px;
          }

          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 35px 20px;
          }

          .footer-brand {
            grid-column: 1 / -1;
          }

          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }

          .footer-bottom-links {
            justify-content: center;
            flex-wrap: wrap;
          }

        }

      `}</style>

      <footer className="footer">

        <div className="footer-container">

          <div className="footer-main">

            {/* BRAND SECTION */}

            <div className="footer-brand">

              <Link to="/" className="footer-logo">

                <span className="footer-logo-icon">C</span>

                <span>
                  Campus<span className="footer-logo-highlight">Connect</span>
                </span>

              </Link>

              <p className="footer-description">
                Your career journey deserves the right opportunities.
                Discover internships, hackathons and scholarships
                that match your potential.
              </p>

              <span className="footer-tagline">
                ✦ Discover. Explore. Achieve.
              </span>

            </div>

            {/* QUICK LINKS */}

            <div className="footer-column">

              <h3>Quick Links</h3>

              <div className="footer-links">

                <Link to="/">Home</Link>

                <Link to="/opportunities">Opportunities</Link>

                <Link to="/dashboard">Dashboard</Link>

                <Link to="/profile">My Profile</Link>

              </div>

            </div>

            {/* STUDENT RESOURCES */}

            <div className="footer-column">

              <h3>Student Resources</h3>

              <div className="footer-links">

                <Link to="/savedOpportunities">
                  Saved Opportunities
                </Link>

                <Link to="/application-tracker">
                  Application Tracker
                </Link>

                <Link to="/signup">
                  Create Account
                </Link>

                <Link to="/login">
                  Login
                </Link>

              </div>

            </div>

            {/* ABOUT */}

            <div className="footer-column">

              <h3>About CampusConnect</h3>

              <p>
                A student-focused platform designed to make
                discovering and managing career opportunities
                easier and more organized.
              </p>

            </div>

          </div>

          {/* FOOTER BOTTOM */}

          <div className="footer-bottom">

            <p>
              © {new Date().getFullYear()} CampusConnect.
              All rights reserved.
            </p>

            <div className="footer-bottom-links">

              <Link to="/">Home</Link>

              <Link to="/opportunities">Explore</Link>

              <Link to="/profile">Profile</Link>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;