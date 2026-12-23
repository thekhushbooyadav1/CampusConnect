import { useEffect, useState } from "react";

const API_URL = "https://campusconnect-oo4i.onrender.com/api";

const initialForm = {
  title: "",
  company: "",
  description: "",
  opportunityType: "Internship",
  location: "",
  workMode: "Remote",
  eligibleDegrees: "",
  eligibleBranches: "",
  eligibleYears: "",
  eligibleGraduationYears: "",
  minCGPA: 0,
  requiredSkills: "",
  applicationDeadline: "",
  applicationLink: "",
  isActive: true,
};

function Admin() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingRole, setCheckingRole] = useState(true);
  const [opportunities, setOpportunities] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const getToken = () =>
    localStorage.getItem("token") || sessionStorage.getItem("token");

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  });

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    const token = getToken();

    if (!token) {
      setMessage("Please login first.");
      setCheckingRole(false);
      return;
    }

    try {
      const response = await fetch(`${API_URL}/auth/profile`, {
        headers: getHeaders(),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessage(result.message || "Unable to verify your account.");
        setCheckingRole(false);
        return;
      }

      if (result.data?.role.toLowerCase() !== "admin") {
        setMessage("Access denied! Only Admin can access this page.");
        setCheckingRole(false);
        return;
      }

      setIsAdmin(true);
      await fetchOpportunities();
    } catch (error) {
      setMessage("Server error while verifying Admin access.");
    } finally {
      setCheckingRole(false);
    }
  };

  const fetchOpportunities = async () => {
    try {
      const response = await fetch(`${API_URL}/opportunities`);
      const result = await response.json();

      if (result.success) {
        setOpportunities(result.data || []);
      } else {
        setMessage(result.message || "Unable to fetch opportunities.");
      }
    } catch (error) {
      setMessage("Unable to connect to server.");
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const prepareData = () => ({
    ...formData,
    eligibleDegrees: formData.eligibleDegrees
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),

    eligibleBranches: formData.eligibleBranches
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),

    eligibleYears: formData.eligibleYears
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((item) => !Number.isNaN(item)),

    eligibleGraduationYears: formData.eligibleGraduationYears
      .split(",")
      .map((item) => Number(item.trim()))
      .filter((item) => !Number.isNaN(item)),

    minCGPA: Number(formData.minCGPA),

    requiredSkills: formData.requiredSkills
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const url = editingId
        ? `${API_URL}/opportunities/${editingId}`
        : `${API_URL}/opportunities`;

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",
        headers: getHeaders(),
        body: JSON.stringify(prepareData()),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessage(result.message || "Something went wrong.");
        return;
      }

      setMessage(result.message);
      setFormData(initialForm);
      setEditingId(null);
      await fetchOpportunities();
    } catch (error) {
      setMessage("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (opportunity) => {
    setEditingId(opportunity._id);

    setFormData({
      title: opportunity.title || "",
      company: opportunity.company || "",
      description: opportunity.description || "",
      opportunityType: opportunity.opportunityType || "Internship",
      location: opportunity.location || "",
      workMode: opportunity.workMode || "Remote",
      eligibleDegrees: (opportunity.eligibleDegrees || []).join(", "),
      eligibleBranches: (opportunity.eligibleBranches || []).join(", "),
      eligibleYears: (opportunity.eligibleYears || []).join(", "),
      eligibleGraduationYears: (
        opportunity.eligibleGraduationYears || []
      ).join(", "),
      minCGPA: opportunity.minCGPA ?? 0,
      requiredSkills: (opportunity.requiredSkills || []).join(", "),
      applicationDeadline: opportunity.applicationDeadline
        ? opportunity.applicationDeadline.slice(0, 10)
        : "",
      applicationLink: opportunity.applicationLink || "",
      isActive: opportunity.isActive ?? true,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this opportunity?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(`${API_URL}/opportunities/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setMessage(result.message || "Unable to delete opportunity.");
        return;
      }

      setMessage(result.message);
      await fetchOpportunities();
    } catch (error) {
      setMessage("Unable to connect to server.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData(initialForm);
    setMessage("");
  };

  if (checkingRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-slate-600">
          Verifying Admin access...
        </p>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-md w-full">
          <div className="text-5xl mb-4">🔒</div>
          <h1 className="text-2xl font-bold text-slate-800 mb-3">
            Access Restricted
          </h1>
          <p className="text-slate-600">{message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <p className="text-sm font-semibold text-purple-600 mb-2">
            CAMPUSCONNECT ADMIN
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
            Admin Dashboard
          </h1>
          <p className="text-slate-500 mt-2">
            Manage internships, jobs, hackathons and other opportunities.
          </p>
        </div>

        {message && (
          <div className="mb-6 p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-700">
            {message}
          </div>
        )}

        {/* Add / Edit Form */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-10">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            {editingId ? "Edit Opportunity" : "Add New Opportunity"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Opportunity Title *
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-purple-500"
                  placeholder="Software Developer Intern"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Company *
                </label>
                <input
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-purple-500"
                  placeholder="Google"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2">
                Description *
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows="4"
                className="w-full border border-slate-300 rounded-lg p-3 outline-none focus:border-purple-500"
                placeholder="Describe the opportunity..."
              />
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Opportunity Type *
                </label>
                <select
                  name="opportunityType"
                  value={formData.opportunityType}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                >
                  <option>Internship</option>
                  <option>Full-Time</option>
                  <option>Hackathon</option>
                  <option>Competition</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Work Mode *
                </label>
                <select
                  name="workMode"
                  value={formData.workMode}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                >
                  <option>Remote</option>
                  <option>On-site</option>
                  <option>Hybrid</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Location *
                </label>
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  required
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="Bangalore / Remote"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Eligible Degrees
                </label>
                <input
                  name="eligibleDegrees"
                  value={formData.eligibleDegrees}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="B.Tech, B.E., MCA"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Eligible Branches
                </label>
                <input
                  name="eligibleBranches"
                  value={formData.eligibleBranches}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="CSE, IT, ECE"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Eligible Years
                </label>
                <input
                  name="eligibleYears"
                  value={formData.eligibleYears}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="1, 2, 3, 4"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Graduation Years
                </label>
                <input
                  name="eligibleGraduationYears"
                  value={formData.eligibleGraduationYears}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="2027, 2028, 2029"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold mb-2">
                  Minimum CGPA
                </label>
                <input
                  type="number"
                  name="minCGPA"
                  value={formData.minCGPA}
                  onChange={handleChange}
                  min="0"
                  max="10"
                  step="0.01"
                  className="w-full border border-slate-300 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Required Skills
                </label>
                <input
                  name="requiredSkills"
                  value={formData.requiredSkills}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="React, JavaScript, Node.js"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Application Deadline
                </label>
                <input
                  type="date"
                  name="applicationDeadline"
                  value={formData.applicationDeadline}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Application Link
                </label>
                <input
                  type="url"
                  name="applicationLink"
                  value={formData.applicationLink}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
                  placeholder="https://company.com/careers"
                />
              </div>
            </div>

            <label className="flex items-center gap-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="w-4 h-4"
              />
              Make this opportunity active
            </label>

            <div className="flex flex-wrap gap-3 pt-3">
              <button
                type="submit"
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-7 py-3 rounded-lg disabled:opacity-60"
              >
                {loading
                  ? "Please wait..."
                  : editingId
                  ? "Update Opportunity"
                  : "Add Opportunity"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold px-7 py-3 rounded-lg"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Opportunity List */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              Manage Opportunities
            </h2>

            <span className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold">
              Total: {opportunities.length}
            </span>
          </div>

          {opportunities.length === 0 ? (
            <p className="text-slate-500 text-center py-10">
              No opportunities available.
            </p>
          ) : (
            <div className="space-y-4">
              {opportunities.map((opportunity) => (
                <div
                  key={opportunity._id}
                  className="border border-slate-200 rounded-xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div>
                    <h3 className="text-lg font-bold text-slate-800">
                      {opportunity.title}
                    </h3>

                    <p className="text-slate-600 mt-1">
                      {opportunity.company} · {opportunity.opportunityType}
                    </p>

                    <p className="text-sm text-slate-500 mt-1">
                      {opportunity.location} · {opportunity.workMode}
                    </p>

                    <span
                      className={`inline-block mt-3 text-xs font-semibold px-3 py-1 rounded-full ${
                        opportunity.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {opportunity.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(opportunity)}
                      className="bg-blue-100 hover:bg-blue-200 text-blue-700 px-5 py-2 rounded-lg font-semibold"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(opportunity._id)}
                      className="bg-red-100 hover:bg-red-200 text-red-700 px-5 py-2 rounded-lg font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Admin;