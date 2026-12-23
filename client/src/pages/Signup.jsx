import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "https://campusconnect-oo4i.onrender.com/api/auth";

function Signup() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    college: "",
    degree: "",
    branch: "",
    currentYear: "",
    graduationYear: "",
    cgpa: "",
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    const requiredFields = [
      "name",
      "email",
      "password",
      "confirmPassword",
      "college",
      "degree",
      "branch",
      "currentYear",
      "graduationYear",
    ];

    for (const field of requiredFields) {
      if (!String(formData[field]).trim()) {
        setError("Please fill in all required fields.");
        return;
      }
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

    const currentYear = Number(formData.currentYear);
    const graduationYear = Number(formData.graduationYear);

    if (!Number.isInteger(currentYear) || currentYear < 1 || currentYear > 4) {
      setError("Please select a valid current academic year.");
      return;
    }

    if (!Number.isInteger(graduationYear) || graduationYear < 2026) {
      setError("Please enter a valid graduation year.");
      return;
    }

    if (
      formData.cgpa.trim() !== "" &&
      (Number(formData.cgpa) < 0 || Number(formData.cgpa) > 10)
    ) {
      setError("CGPA must be between 0 and 10.");
      return;
    }

    // Backend ko required fields aur optional CGPA bhejenge
    const signupData = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      college: formData.college.trim(),
      degree: formData.degree.trim(),
      branch: formData.branch.trim(),
      currentYear,
      graduationYear,
    };

    if (formData.cgpa.trim() !== "") {
      signupData.cgpa = Number(formData.cgpa);
    }

    try {
      setLoading(true);
      setError("");
      setMessage("");

      const response = await fetch(`${API_URL}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signupData),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Signup failed. Please try again.");
      }

      setMessage(result.message || "Account created successfully!");

      // Successful signup ke baad Login page par redirect
      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.error("Signup Error:", err);

      if (err instanceof TypeError) {
        setError(
          "Unable to connect to the server. Please check whether the backend is running."
        );
      } else {
        setError(err.message || "Something went wrong. Please try again.");
      }

    } finally {
      setLoading(false);
    }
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
          background: linear-gradient(135deg, #f7f8ff, #f0f4ff, #fafbff);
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

        .signup-left {
          position: relative;
          padding: 55px 45px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          color: white;
          background: linear-gradient(145deg, #171d3b, #222b55, #343d70);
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
          color: white;
          text-decoration: none;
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
          cursor: pointer;
        }

        .signup-submit:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px #394fba55;
        }

        .signup-submit:disabled {
          opacity: .7;
          cursor: not-allowed;
        }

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
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }

        @keyframes studentBounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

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

            {/* PERSONAL DETAILS */}

            <div className="signup-field">
              <label htmlFor="name">Full Name *</label>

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

            <div className="signup-field">
              <label htmlFor="email">Email Address *</label>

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
              <label htmlFor="password">Create Password *</label>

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

            <div className="signup-field">
              <label htmlFor="confirmPassword">
                Confirm Password *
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

            {/* ACADEMIC DETAILS */}

            <div className="signup-field">
              <label htmlFor="college">College Name *</label>

              <input
                id="college"
                type="text"
                name="college"
                placeholder="Enter your college name"
                value={formData.college}
                onChange={handleChange}
                className="signup-input"
              />
            </div>

            <div className="signup-field">
              <label htmlFor="degree">Degree *</label>

              <select
                id="degree"
                name="degree"
                value={formData.degree}
                onChange={handleChange}
                className="signup-input"
              >
                <option value="">Select your degree</option>
                <option value="B.Tech">B.Tech</option>
                <option value="B.E.">B.E.</option>
                <option value="BCA">BCA</option>
                <option value="M.Tech">M.Tech</option>
                <option value="MCA">MCA</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="signup-field">
              <label htmlFor="branch">Branch *</label>

              <input
                id="branch"
                type="text"
                name="branch"
                placeholder="e.g. Computer Science and Engineering"
                value={formData.branch}
                onChange={handleChange}
                className="signup-input"
              />
            </div>

            <div className="signup-field">
              <label htmlFor="currentYear">Current Academic Year *</label>

              <select
                id="currentYear"
                name="currentYear"
                value={formData.currentYear}
                onChange={handleChange}
                className="signup-input"
              >
                <option value="">Select current year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            <div className="signup-field">
              <label htmlFor="graduationYear">Graduation Year *</label>

              <input
                id="graduationYear"
                type="number"
                name="graduationYear"
                placeholder="e.g. 2029"
                min="2026"
                value={formData.graduationYear}
                onChange={handleChange}
                className="signup-input"
              />
            </div>

            <div className="signup-field">
              <label htmlFor="cgpa">CGPA (Optional)</label>

              <input
                id="cgpa"
                type="number"
                name="cgpa"
                placeholder="e.g. 8.5"
                min="0"
                max="10"
                step="0.01"
                value={formData.cgpa}
                onChange={handleChange}
                className="signup-input"
              />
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

            {/* FEEDBACK */}

            {error && (
              <div className="signup-error">
                {error}
              </div>
            )}

            {message && (
              <div className="signup-success">
                {message}
              </div>
            )}

            {/* SUBMIT */}

            <button
              type="submit"
              className="signup-submit"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account →"}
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