import { useState } from "react";
import { Link } from "react-router-dom";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    college: "",
    degree: "B.Tech",
    branch: "",
    currentYear: "2nd Year",
    graduationYear: "",
    cgpa: "",
    skills: "",
    interests: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.college.trim()) {
      setMessage("Please fill in your name, email and college.");
      return;
    }

    if (
      formData.cgpa !== "" &&
      (Number(formData.cgpa) < 0 || Number(formData.cgpa) > 10)
    ) {
      setMessage("CGPA must be between 0 and 10.");
      return;
    }

    setMessage(
      "Profile details saved successfully! Backend integration is pending."
    );
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100";

  const labelClass = "block text-sm font-semibold text-slate-700 mb-2";

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12">

      <div className="max-w-5xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <p className="text-sm font-bold text-indigo-600 uppercase tracking-widest">
            Student Account
          </p>

          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mt-2">
            My Student Profile
          </h1>

          <p className="text-slate-500 mt-2">
            Manage your personal, academic and professional information.
          </p>
        </div>

        {/* Profile Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171d3b] via-[#222b55] to-[#343d70] p-7 md:p-9 mb-8 shadow-xl">

          <div className="absolute -right-12 -top-20 w-64 h-64 rounded-full bg-indigo-400/10"></div>
          <div className="absolute right-40 -bottom-28 w-56 h-56 rounded-full bg-purple-400/10"></div>

          <div className="relative flex flex-col sm:flex-row items-center sm:items-center gap-5">

            <div className="w-24 h-24 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
              {formData.name.trim()
                ? formData.name.trim().charAt(0).toUpperCase()
                : "👩‍🎓"}
            </div>

            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold text-white">
                {formData.name || "Your Name"}
              </h2>

              <p className="text-indigo-100 mt-1">
                {formData.college || "Your College Name"}
              </p>

              <span className="inline-block mt-3 px-4 py-1 rounded-full bg-white/15 text-indigo-100 text-xs font-semibold border border-white/20">
                Student Profile
              </span>
            </div>

          </div>
        </div>

        {/* Profile Form */}
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
        >

          {/* Personal Information */}
          <div className="p-6 md:p-9 border-b border-slate-100">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-slate-900">
                Personal Information
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Basic details about you.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div>
                <label className={labelClass}>Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className={labelClass}>Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your email"
                />
              </div>

            </div>
          </div>

          {/* Academic Information */}
          <div className="p-6 md:p-9 border-b border-slate-100">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-slate-900">
                Academic Information
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Add your educational details to find relevant opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              <div className="md:col-span-2">
                <label className={labelClass}>College / University *</label>
                <input
                  type="text"
                  name="college"
                  value={formData.college}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Enter your college name"
                />
              </div>

              <div>
                <label className={labelClass}>Degree</label>
                <select
                  name="degree"
                  value={formData.degree}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>B.Tech</option>
                  <option>M.Tech</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>B.Sc</option>
                  <option>M.Sc</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Branch</label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. Computer Science"
                />
              </div>

              <div>
                <label className={labelClass}>Current Year</label>
                <select
                  name="currentYear"
                  value={formData.currentYear}
                  onChange={handleChange}
                  className={inputClass}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Graduation Year</label>
                <input
                  type="number"
                  name="graduationYear"
                  value={formData.graduationYear}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. 2029"
                  min="2020"
                  max="2040"
                />
              </div>

              <div>
                <label className={labelClass}>CGPA</label>
                <input
                  type="number"
                  name="cgpa"
                  value={formData.cgpa}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="e.g. 8.5"
                  min="0"
                  max="10"
                  step="0.01"
                />
              </div>

            </div>
          </div>

          {/* Skills and Interests */}
          <div className="p-6 md:p-9">

            <div className="mb-7">
              <h2 className="text-xl font-bold text-slate-900">
                Skills & Interests
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Help us understand your interests and technical skills.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">

              <div>
                <label className={labelClass}>Your Skills</label>
                <input
                  type="text"
                  name="skills"
                  value={formData.skills}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="C++, React, Python, Java"
                />
                <p className="text-xs text-slate-400 mt-2">
                  Separate multiple skills using commas.
                </p>
              </div>

              <div>
                <label className={labelClass}>Your Interests</label>
                <input
                  type="text"
                  name="interests"
                  value={formData.interests}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Web Development, AI, DSA"
                />
                <p className="text-xs text-slate-400 mt-2">
                  Separate multiple interests using commas.
                </p>
              </div>

            </div>
          </div>

          {/* Feedback Message */}
          {message && (
            <div
              className={`mx-6 md:mx-9 mb-5 p-4 rounded-xl text-sm font-medium ${
                message.startsWith("Profile")
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-600 border border-red-200"
              }`}
            >
              {message}
            </div>
          )}

          {/* Buttons */}
          <div className="px-6 md:px-9 py-6 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row gap-4 justify-between">

            <Link
              to="/dashboard"
              className="text-center px-6 py-3 rounded-xl border border-slate-300 text-slate-600 font-semibold hover:bg-white transition"
            >
              ← Back to Dashboard
            </Link>

            <button
              type="submit"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] text-white font-bold shadow-lg shadow-indigo-200 hover:shadow-xl hover:-translate-y-0.5 transition"
            >
              Save Profile
            </button>

          </div>

        </form>

        <p className="text-center text-xs text-slate-400 mt-6">
          Your profile information helps CampusConnect find relevant opportunities for you.
        </p>

      </div>
    </div>
  );
}

export default Profile;