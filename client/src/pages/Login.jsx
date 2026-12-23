
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "https://campusconnect-oo4i.onrender.com/api/auth";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setMessageType("");

    if (!formData.email.trim() || !formData.password) {
      setMessage("Please enter both email and password.");
      setMessageType("error");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Login failed. Please try again.");
      }

      if (!result.data?.token || !result.data?.student) {
        throw new Error("Invalid login response from server.");
      }

      // Store authentication data
      const storage = rememberMe ? localStorage : sessionStorage;

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");

      storage.setItem("token", result.data.token);
      storage.setItem("user", JSON.stringify(result.data.student));

      setMessage(result.message || "Login successful!");
      setMessageType("success");

      setTimeout(() => {
        navigate("/dashboard");
      }, 800);

    } catch (error) {
      setMessage(
        error.message === "Failed to fetch"
          ? "Unable to connect to server. Please make sure the backend is running."
          : error.message
      );
      setMessageType("error");

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-left">

          <Link to="/" className="login-brand">
            <span className="brand-icon">C</span>
            CampusConnect
          </Link>

          <div className="login-left-content">

            <span className="welcome-tag">WELCOME BACK</span>

            <h1>
              Your next
              <br />
              opportunity
              <br />
              <span>is waiting.</span>
            </h1>

            <p>
              Continue your journey with CampusConnect.
              Discover opportunities and move closer
              to your career goals.
            </p>

            <div className="login-illustration">

              <div className="illustration-circle circle-one"></div>
              <div className="illustration-circle circle-two"></div>

              <div className="illustration-card">
                <div className="illustration-icon">🚀</div>

                <div>
                  <strong>Keep Growing</strong>
                  <span>Your future starts today</span>
                </div>
              </div>

              <div className="floating-card floating-card-one">
                ✨ Explore Opportunities
              </div>

              <div className="floating-card floating-card-two">
                🎯 Achieve Your Goals
              </div>

            </div>
          </div>

          <div className="login-left-footer">
            Discover. Connect. Grow.
          </div>

        </div>

        <div className="login-right">

          <div className="login-form-wrapper">

            <div className="mobile-brand">
              <Link to="/" className="login-brand">
                <span className="brand-icon">C</span>
                CampusConnect
              </Link>
            </div>

            <div className="form-heading">

              <span className="form-tag">WELCOME BACK</span>

              <h2>Login to Your Account</h2>

              <p>
                Enter your details to continue your journey
                with CampusConnect.
              </p>

            </div>

            <form onSubmit={handleSubmit}>

              <div className="form-group">

                <label htmlFor="email">Email Address</label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="password">Password</label>

                <div className="password-wrapper">

                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              <div className="login-options">

                <label className="remember-row">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />

                  <span>Remember me</span>

                </label>

                <button
                  type="button"
                  className="forgot-password"
                  onClick={() => {
                    setMessage(
                      "Forgot password functionality will be added later."
                    );
                    setMessageType("info");
                  }}
                >
                  Forgot Password?
                </button>

              </div>

              {message && (
                <div
                  className={`login-message ${
                    messageType === "error"
                      ? "error-message"
                      : messageType === "success"
                      ? "success-message"
                      : "info-message"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="login-submit"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login to Account"}
                <span>{loading ? "..." : "→"}</span>
              </button>

            </form>

            <div className="signup-link">
              Don't have an account?
              <Link to="/signup"> Create Account</Link>
            </div>

            <Link to="/" className="back-home">
              ← Back to Home
            </Link>

            <div className="login-bottom-text">
              © {new Date().getFullYear()} CampusConnect. All rights reserved.
            </div>

          </div>

        </div>

      </div>

      <style>{`

        .login-page {
          min-height: 100vh;
          padding: 35px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #f4f6fc;
        }

        .login-container {
          width: 100%;
          max-width: 1150px;
          min-height: 680px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(25, 35, 75, 0.12);
        }

        .login-left {
          position: relative;
          overflow: hidden;
          padding: 42px 48px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          color: white;
          background: linear-gradient(145deg, #171d3b, #222b55, #343d70);
        }

        .login-brand {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: white;
          font-size: 23px;
          font-weight: 750;
          width: fit-content;
        }

        .brand-icon {
          width: 39px;
          height: 39px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: linear-gradient(135deg, #818cf8, #a78bfa);
          color: white;
          font-size: 23px;
          font-weight: 800;
        }

        .login-left-content {
          position: relative;
          z-index: 2;
          margin-top: 45px;
        }

        .welcome-tag,
        .form-tag {
          display: inline-block;
          font-size: 11px;
          font-weight: 750;
          letter-spacing: 2px;
          color: #a5b4fc;
          margin-bottom: 18px;
        }

        .login-left h1 {
          font-size: clamp(36px, 4vw, 49px);
          line-height: 1.17;
          font-weight: 800;
          letter-spacing: -1.5px;
        }

        .login-left h1 span {
          color: #a5b4fc;
        }

        .login-left-content > p {
          max-width: 390px;
          margin-top: 22px;
          color: #c5cbe2;
          font-size: 15px;
          line-height: 1.8;
        }

        .login-illustration {
          height: 190px;
          position: relative;
          margin-top: 30px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .illustration-circle {
          position: absolute;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.12);
        }

        .circle-one {
          width: 180px;
          height: 180px;
        }

        .circle-two {
          width: 135px;
          height: 135px;
        }

        .illustration-card {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 20px 25px;
          border-radius: 16px;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          backdrop-filter: blur(12px);
        }

        .illustration-icon {
          font-size: 35px;
        }

        .illustration-card strong,
        .illustration-card span {
          display: block;
        }

        .illustration-card strong {
          font-size: 16px;
        }

        .illustration-card span {
          margin-top: 4px;
          color: #c5cbe2;
          font-size: 12px;
        }

        .floating-card {
          position: absolute;
          z-index: 3;
          padding: 10px 14px;
          border-radius: 10px;
          background: white;
          color: #252d55;
          font-size: 11px;
          font-weight: 700;
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
          animation: loginFloat 3s ease-in-out infinite;
        }

        .floating-card-one {
          top: 10px;
          right: 0;
        }

        .floating-card-two {
          bottom: 5px;
          left: 0;
          animation-delay: 1s;
        }

        @keyframes loginFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        .login-left-footer {
          position: relative;
          z-index: 2;
          color: #aeb7d7;
          font-size: 13px;
          letter-spacing: 1px;
        }

        .login-right {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 45px 55px;
          background: #ffffff;
        }

        .login-form-wrapper {
          width: 100%;
          max-width: 410px;
        }

        .mobile-brand {
          display: none;
        }

        .form-heading {
          margin-bottom: 35px;
        }

        .form-heading .form-tag {
          color: #6366f1;
          margin-bottom: 10px;
        }

        .form-heading h2 {
          font-size: 30px;
          font-weight: 800;
          color: #171d3b;
          letter-spacing: -0.8px;
        }

        .form-heading p {
          margin-top: 9px;
          color: #778096;
          font-size: 14px;
          line-height: 1.7;
        }

        .form-group {
          margin-bottom: 23px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          color: #252b43;
          font-size: 13px;
          font-weight: 650;
        }

        .form-group input {
          width: 100%;
          height: 50px;
          padding: 0 15px;
          border: 1px solid #e1e5ef;
          border-radius: 9px;
          outline: none;
          color: #252b43;
          background: #fbfcff;
          font-size: 13px;
          transition: 0.2s ease;
        }

        .form-group input:focus {
          border-color: #6366f1;
          background: white;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.1);
        }

        .form-group input::placeholder {
          color: #a0a8b8;
        }

        .password-wrapper {
          position: relative;
        }

        .password-wrapper input {
          padding-right: 65px;
        }

        .password-toggle {
          position: absolute;
          top: 50%;
          right: 14px;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #6366f1;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .login-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin: 5px 0 25px;
        }

        .remember-row {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #69738a;
          font-size: 12px;
          cursor: pointer;
        }

        .remember-row input {
          width: 15px;
          height: 15px;
          accent-color: #4f46e5;
          cursor: pointer;
        }

        .forgot-password {
          border: none;
          background: transparent;
          color: #4f46e5;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .forgot-password:hover {
          text-decoration: underline;
        }

        .login-message {
          padding: 11px 13px;
          margin-bottom: 16px;
          border-radius: 8px;
          font-size: 12px;
          line-height: 1.5;
        }

        .error-message {
          background: #fff1f2;
          color: #be123c;
          border: 1px solid #fecdd3;
        }

        .success-message {
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
        }

        .info-message {
          background: #eff6ff;
          color: #1d4ed8;
          border: 1px solid #bfdbfe;
        }

        .login-submit {
          width: 100%;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: none;
          border-radius: 9px;
          background: linear-gradient(135deg, #4f46e5, #7c3aed);
          color: white;
          font-size: 14px;
          font-weight: 700;
          box-shadow: 0 7px 18px rgba(79,70,229,0.22);
          transition: 0.25s ease;
          cursor: pointer;
        }

        .login-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(79,70,229,0.3);
        }

        .login-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-submit span {
          font-size: 20px;
        }

        .signup-link {
          margin-top: 28px;
          text-align: center;
          color: #7b8498;
          font-size: 13px;
        }

        .signup-link a {
          color: #4f46e5;
          font-weight: 750;
        }

        .signup-link a:hover {
          text-decoration: underline;
        }

        .back-home {
          display: block;
          width: fit-content;
          margin: 20px auto 0;
          color: #778096;
          font-size: 12px;
        }

        .back-home:hover {
          color: #4f46e5;
        }

        .login-bottom-text {
          margin-top: 35px;
          text-align: center;
          color: #a0a8b8;
          font-size: 11px;
        }

        @media (max-width: 850px) {
          .login-container {
            grid-template-columns: 0.85fr 1.15fr;
          }

          .login-left {
            padding: 35px 28px;
          }

          .login-right {
            padding: 40px 30px;
          }

          .login-left h1 {
            font-size: 36px;
          }
        }

        @media (max-width: 650px) {
          .login-page {
            padding: 15px;
          }

          .login-container {
            max-width: 450px;
            grid-template-columns: 1fr;
            min-height: auto;
          }

          .login-left {
            display: none;
          }

          .login-right {
            padding: 35px 25px;
          }

          .mobile-brand {
            display: block;
            margin-bottom: 35px;
          }

          .mobile-brand .login-brand {
            color: #171d3b;
            font-size: 21px;
          }

          .form-heading h2 {
            font-size: 26px;
          }
        }

      `}</style>
    </div>
  );
}

export default Login;
