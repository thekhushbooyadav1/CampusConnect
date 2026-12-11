import { useState } from "react";
import { Link } from "react-router-dom";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setError("");
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      setError("Please fill in all the fields.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setError("Please accept the Terms and Conditions.");
      return;
    }

    setMessage(
      "Form validation successful! Account creation will be enabled after backend integration."
    );
  };

  return (
    <div className="signup-page">

      <style>{`

        .signup-page {
          min-height: 100vh;
          padding: 55px 6%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(
            135deg,
            #f7f8ff,
            #f0f4ff,
            #fafbff
          );
        }

        .signup-container {
          width: 100%;
          max-width: 1120px;
          min-height: 650px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: white;
          border-radius: 25px;
          overflow: hidden;
          box-shadow: 0 25px 70px #202b5518;
        }

        /* LEFT PANEL - DARK NAVY */

        .signup-left {
          position: relative;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          color: white;
          background: linear-gradient(
            145deg,
            #171d3b,
            #222b55,
            #343d70
          );
        }

        .signup-left::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          top: -130px;
          right: -120px;
          border-radius: 50%;
          background: #ffffff12;
        }

        .signup-left::after {
          content: "";
          position: absolute;
          width: 300px;
          height: 300px;
          bottom: -130px;
          left: -100px;
          border-radius: 50%;
          background: #ffffff12;
        }

        .signup-brand {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 23px;
          font-weight: 800;
        }

        .signup-brand-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          background: #ffffff25;
          border: 1px solid #ffffff40;
        }

        .signup-left-content {
          position: relative;
          z-index: 2;
          margin-top: 35px;
        }

        .signup-left-content h1 {
          max-width: 430px;
          font-size: 39px;
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -1px;
        }

        .signup-left-content p {
          max-width: 390px;
          margin-top: 20px;
          color: #dbe4ff;
          font-size: 15px;
          line-height: 1.9;
        }

        /* ILLUSTRATIONS - UNCHANGED */

        .signup-illustration {
          position: relative;
          z-index: 2;
          height: 190px;
          margin-top: 25px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .illustration-circle {
          position: absolute;
          width: 175px;
          height: 175px;
          border-radius: 50%;
          background: #ffffff20;
          border: 1px solid #ffffff30;
        }

        .illustration-student {
          position: relative;
          z-index: 2;
          font-size: 100px;
          filter: drop-shadow(0 15px 15px #24216a40);
          animation: studentBounce 4s ease-in-out infinite;
        }

        .illustration-book {
          position: absolute;
          top: 15px;
          right: 20px;
          font-size: 38px;
          animation: signupFloat 4s ease-in-out infinite;
        }

        .illustration-cap {
          position: absolute;
          bottom: 5px;
          left: 25px;
          font-size: 40px;
          animation: signupFloat 5s ease-in-out infinite;
        }

        .illustration-star {
          position: absolute;
          top: 25px;
          left: 45px;
          font-size: 25px;
        }

        .signup-left-footer {
          position: relative;
          z-index: 2;
          color: #dbe4ff;
          font-size: 13px;
        }

        /* RIGHT PANEL */

        .signup-right {
          padding: 50px 55px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .signup-heading {
          margin-bottom: 28px;
        }

        .signup-heading span {
          color: #4f46e5;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .signup-heading h2 {
          margin-top: 10px;
          color: #20203a;
          font-size: 31px;
          font-weight: 800;
          letter-spacing: -1px;
        }

        .signup-heading p {
          margin-top: 8px;
          color: #85859a;
          font-size: 14px;
        }

        /* INPUTS */

        .signup-form {
          display: flex;
          flex-direction: column;
          gap: 17px;
        }

        .signup-field label {
          display: block;
          margin-bottom: 8px;
          color: #34344c;
          font-size: 13px;
          font-weight: 700;
        }

        .signup-input-wrapper {
          position: relative;
        }

        .signup-input {
          width: 100%;
          height: 49px;
          padding: 0 15px;
          border: 1px solid #e5e4ef;
          border-radius: 10px;
          outline: none;
          background: #fcfcff;
          color: #25243e;
          font-size: 14px;
          transition: .25s;
        }

        .signup-input:focus {
          border-color: #5366d6;
          background: white;
          box-shadow: 0 0 0 3px #5366d61a;
        }

        .signup-input::placeholder {
          color: #aaaabb;
        }

        .password-input {
          padding-right: 65px;
        }

        .password-toggle {
          position: absolute;
          right: 13px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #4f46e5;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        /* TERMS */

        .signup-terms {
          display: flex;
          align-items: flex-start;
          gap: 9px;
          margin-top: 2px;
        }

        .signup-terms input {
          margin-top: 4px;
          accent-color: #4f46e5;
        }

        .signup-terms label {
          color: #85859a;
          font-size: 12px;
          line-height: 1.7;
        }

        .signup-terms strong {
          color: #4f46e5;
        }

        /* BUTTON */

        .signup-submit {
          width: 100%;
          height: 51px;
          margin-top: 5px;
          border: none;
          border-radius: 10px;
          color: white;
          background: linear-gradient(110deg, #394fba, #647ce8);
          font-size: 14px;
          font-weight: 750;
          box-shadow: 0 8px 20px #394fba33;
          transition: .25s;
        }

        .signup-submit:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px #394fba55;
        }

        /* FEEDBACK */

        .signup-error {
          padding: 11px 13px;
          border-radius: 9px;
          background: #fff0f0;
          color: #d33b3b;
          font-size: 12px;
          line-height: 1.6;
        }

        .signup-success {
          padding: 11px 13px;
          border-radius: 9px;
          background: #e9f9ef;
          color: #16804c;
          font-size: 12px;
          line-height: 1.6;
        }

        /* LOGIN LINK */

        .signup-login {
          margin-top: 25px;
          text-align: center;
          color: #85859a;
          font-size: 13px;
        }

        .signup-login a {
          color: #4f46e5;
          font-weight: 750;
        }

        .signup-login a:hover {
          text-decoration: underline;
        }

        @keyframes signupFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes studentBounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-9px);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 850px) {

          .signup-container {
            max-width: 550px;
            grid-template-columns: 1fr;
          }

          .signup-left {
            min-height: 380px;
            padding: 35px;
          }

          .signup-left-content h1 {
            font-size: 32px;
          }

          .signup-illustration {
            height: 110px;
            margin-top: 10px;
          }

          .illustration-circle {
            width: 110px;
            height: 110px;
          }

          .illustration-student {
            font-size: 65px;
          }

          .signup-right {
            padding: 40px 35px;
          }

        }

        @media (max-width: 500px) {

          .signup-page {
            padding: 20px 12px;
          }

          .signup-container {
            border-radius: 18px;
          }

          .signup-left {
            min-height: 350px;
            padding: 28px 24px;
          }

          .signup-left-content h1 {
            font-size: 28px;
          }

          .signup-left-content p {
            font-size: 13px;
          }

          .signup-right {
            padding: 35px 23px;
          }

          .signup-heading h2 {
            font-size: 27px;
          }

        }

      `}</style>

      <div className="signup-container">

        {/* LEFT PANEL */}

        <div className="signup-left">

          <Link to="/" className="signup-brand">
            <span className="signup-brand-icon">C</span>
            CampusConnect
          </Link>

          <div className="signup-left-content">

            <h1>
              Your next big opportunity starts here.
            </h1>

            <p>
              Create your student profile, discover opportunities
              that match your potential and take the next step
              towards your career goals.
            </p>

          </div>

          <div className="signup-illustration">

            <div className="illustration-circle"></div>

            <span className="illustration-student">🧑‍🎓</span>

            <span className="illustration-book">📚</span>

            <span className="illustration-cap">🎓</span>

            <span className="illustration-star">✦</span>

          </div>

          <p className="signup-left-footer">
            ✦ Discover. Explore. Achieve.
          </p>

        </div>

        {/* RIGHT PANEL */}

        <div className="signup-right">

          <div className="signup-heading">

            <span>JOIN CAMPUSCONNECT</span>

            <h2>Create Account</h2>

            <p>
              Enter your details to get started.
            </p>

          </div>

          <form className="signup-form" onSubmit={handleSubmit}>

            {/* NAME */}

            <div className="signup-field">

              <label htmlFor="name">Full Name</label>

              <input
                id="name"
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                className="signup-input"
              />

            </div>

            {/* EMAIL */}

            <div className="signup-field">

              <label htmlFor="email">Email Address</label>

              <input
                id="email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                value={formData.email}
                onChange={handleChange}
                className="signup-input"
              />

            </div>

            {/* PASSWORD */}

            <div className="signup-field">

              <label htmlFor="password">Create Password</label>

              <div className="signup-input-wrapper">

                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Create a password"
                  value={formData.password}
                  onChange={handleChange}
                  className="signup-input password-input"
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

            {/* CONFIRM PASSWORD */}

            <div className="signup-field">

              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="signup-input-wrapper">

                <input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="signup-input password-input"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>

              </div>

            </div>

            {/* TERMS */}

            <div className="signup-terms">

              <input
                id="terms"
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => {
                  setAgreeTerms(e.target.checked);
                  setError("");
                }}
              />

              <label htmlFor="terms">
                I agree to the <strong>Terms and Conditions</strong>
                {" "}and acknowledge the platform guidelines.
              </label>

            </div>

            {/* ERROR MESSAGE */}

            {error && (
              <div className="signup-error">
                {error}
              </div>
            )}

            {/* SUCCESS MESSAGE */}

            {message && (
              <div className="signup-success">
                {message}
              </div>
            )}

            {/* SUBMIT */}

            <button type="submit" className="signup-submit">
              Create Account →
            </button>

          </form>

          <p className="signup-login">
            Already have an account?
            <Link to="/login"> Login</Link>
          </p>

        </div>

      </div>

    </div>
  );
}

export default Signup;