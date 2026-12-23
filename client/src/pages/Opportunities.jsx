import { useEffect, useState } from "react";

const API_URL = "https://campusconnect-oo4i.onrender.com/api";

function Opportunities() {
  const [opportunities, setOpportunities] = useState([]);
  const [student, setStudent] = useState(null);
  const [applications, setApplications] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [activeTab, setActiveTab] = useState("For You");

  const [saved, setSaved] = useState([]);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState("success");

  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState(null);

  const getToken = () =>
    localStorage.getItem("token") ||
    sessionStorage.getItem("token");

  // Fetch opportunities, profile and applications
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const token = getToken();

        const opportunityResponse = await fetch(
          `${API_URL}/opportunities`
        );

        const opportunityResult = await opportunityResponse.json();

        if (!opportunityResponse.ok || !opportunityResult.success) {
          throw new Error(
            opportunityResult.message || "Unable to fetch opportunities."
          );
        }

        setOpportunities(
          Array.isArray(opportunityResult.data)
            ? opportunityResult.data
            : []
        );

        if (token) {
          const profileResponse = await fetch(
            `${API_URL}/auth/profile`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const profileResult = await profileResponse.json();

          if (!profileResponse.ok || !profileResult.success) {
            throw new Error(
              profileResult.message || "Unable to fetch student profile."
            );
          }

          setStudent(profileResult.data);

          // Fetch existing applications
          const applicationResponse = await fetch(
            `${API_URL}/applications`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const applicationResult = await applicationResponse.json();

          if (!applicationResponse.ok || !applicationResult.success) {
            throw new Error(
              applicationResult.message || "Unable to fetch applications."
            );
          }

          setApplications(
            Array.isArray(applicationResult.data)
              ? applicationResult.data
              : []
          );
        }

        // Load saved opportunities
        try {
          const stored = JSON.parse(
            localStorage.getItem("savedOpportunities") || "[]"
          );

          setSaved(Array.isArray(stored) ? stored : []);
        } catch {
          setSaved([]);
        }

      } catch (error) {
        setFeedback(error.message);
        setFeedbackType("error");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Normalize text
  const normalize = (value) =>
    String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

  // Normalize degree names
  const normalizeDegree = (value) => {
    const degree = normalize(value);

    const degreeAliases = {
      btech: "btech",
      be: "be",
      bsc: "bsc",
      mtech: "mtech",
      me: "me",
      msc: "msc",
      mca: "mca",
      bca: "bca",
    };

    return degreeAliases[degree] || degree;
  };

  // Normalize branch names
  const normalizeBranch = (value) => {
    const branch = normalize(value);

    const branchAliases = {
      cse: "cse",
      computerscienceandengineering: "cse",
      computerscience: "cse",

      it: "it",
      informationtechnology: "it",

      ece: "ece",
      electronicsandcommunicationengineering: "ece",
      electronicsandcommunication: "ece",

      ee: "ee",
      electricalengineering: "ee",

      mech: "me",
      mechanicalengineering: "me",

      civil: "civil",
      civilengineering: "civil",

      chemical: "chemical",
      chemicalengineering: "chemical",
    };

    return branchAliases[branch] || branch;
  };

  // Convert academic year into number
  const normalizeYear = (value) => {
    if (value == null || value === "") return null;

    const match = String(value).match(/[1-4]/);

    return match ? Number(match[0]) : null;
  };

  // Check student eligibility
  const checkEligibility = (opportunity) => {
    if (!student) {
      return {
        status: "Login Required",
        reasons: ["Login to check your eligibility."],
      };
    }

    const reasons = [];
    const missing = [];

    const degrees = opportunity.eligibleDegrees || [];
    const branches = opportunity.eligibleBranches || [];
    const years = opportunity.eligibleYears || [];
    const graduationYears =
      opportunity.eligibleGraduationYears || [];

    const studentDegree = normalizeDegree(student.degree);
    const studentBranch = normalizeBranch(student.branch);
    const studentYear = normalizeYear(student.currentYear);

    if (degrees.length > 0) {
      if (!student.degree) {
        missing.push("Add your degree to your profile.");
      } else if (
        !degrees.some(
          (degree) => normalizeDegree(degree) === studentDegree
        )
      ) {
        reasons.push("Your degree is not eligible.");
      }
    }

    if (branches.length > 0) {
      if (!student.branch) {
        missing.push("Add your branch to your profile.");
      } else if (
        !branches.some(
          (branch) => normalizeBranch(branch) === studentBranch
        )
      ) {
        reasons.push("Your branch is not eligible.");
      }
    }

    if (years.length > 0) {
      if (studentYear === null) {
        missing.push("Add your current academic year.");
      } else if (
        !years.some((year) => Number(year) === studentYear)
      ) {
        reasons.push("Your current academic year does not match.");
      }
    }

    if (graduationYears.length > 0) {
      if (!student.graduationYear) {
        missing.push("Add your graduation year.");
      } else if (
        !graduationYears.some(
          (year) => Number(year) === Number(student.graduationYear)
        )
      ) {
        reasons.push("Your graduation year is not eligible.");
      }
    }

    if (opportunity.minCGPA != null) {
      if (student.cgpa == null || student.cgpa === "") {
        missing.push("Add your CGPA to verify eligibility.");
      } else if (
        Number(student.cgpa) < Number(opportunity.minCGPA)
      ) {
        reasons.push(
          `Minimum CGPA required: ${opportunity.minCGPA}.`
        );
      }
    }

    if (reasons.length > 0) {
      return {
        status: "Not Eligible",
        reasons,
      };
    }

    if (missing.length > 0) {
      return {
        status: "Complete Profile",
        reasons: missing,
      };
    }

    return {
      status: "Eligible",
      reasons: ["You meet all the available eligibility criteria."],
    };
  };

  // Check whether student already applied
  const hasApplied = (opportunity) => {
    return applications.some(
      (application) =>
        application.opportunity?._id === opportunity._id ||
        application.opportunity === opportunity._id
    );
  };

  // Submit application for tracking
  const handleApply = async (opportunity) => {
    const token = getToken();

    if (!token) {
      setFeedback("Please login to track your application.");
      setFeedbackType("error");
      return;
    }

    const eligibility = checkEligibility(opportunity);

    if (eligibility.status !== "Eligible") {
      setFeedback(
        "You must meet the eligibility criteria before tracking this application."
      );
      setFeedbackType("error");
      return;
    }

    if (hasApplied(opportunity)) {
      setFeedback("You have already applied for this opportunity.");
      setFeedbackType("error");
      return;
    }

    try {
      setApplyingId(opportunity._id);
      setFeedback("");

      const response = await fetch(`${API_URL}/applications`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          opportunityId: opportunity._id,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit application."
        );
      }

      // Add newly created application to state
      setApplications((previous) => [
        ...previous,
        {
          ...result.data,
          opportunity,
        },
      ]);

      setFeedback(result.message);
      setFeedbackType("success");

    } catch (error) {
      setFeedback(error.message);
      setFeedbackType("error");
    } finally {
      setApplyingId(null);
    }
  };

  // Filter opportunities
  const filteredOpportunities = opportunities.filter((item) => {
    const title = item.title || "";
    const company = item.company || "";
    const skills = item.requiredSkills || [];

    const matchesSearch =
      title.toLowerCase().includes(search.toLowerCase()) ||
      company.toLowerCase().includes(search.toLowerCase()) ||
      skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      );

    const matchesCategory =
      category === "All" ||
      item.opportunityType === category;

    const matchesLocation =
      location === "All" ||
      item.workMode === location ||
      item.location === location;

    const eligibility = checkEligibility(item);

    const matchesTab =
      activeTab === "Browse All" ||
      eligibility.status === "Eligible";

    return (
      matchesSearch &&
      matchesCategory &&
      matchesLocation &&
      matchesTab
    );
  });

  // Save / Remove opportunity
  const toggleSave = (opportunity) => {
    const opportunityId = opportunity._id || opportunity.id;

    const isAlreadySaved = saved.some(
      (item) => (item._id || item.id) === opportunityId
    );

    const updatedSaved = isAlreadySaved
      ? saved.filter(
          (item) => (item._id || item.id) !== opportunityId
        )
      : [...saved, opportunity];

    try {
      localStorage.setItem(
        "savedOpportunities",
        JSON.stringify(updatedSaved)
      );

      setSaved(updatedSaved);

      setFeedback(
        isAlreadySaved
          ? "Opportunity removed from saved list."
          : "Opportunity saved successfully!"
      );

      setFeedbackType("success");

    } catch {
      setFeedback("Unable to update saved opportunities.");
      setFeedbackType("error");
    }
  };

  const isSaved = (opportunity) => {
    const id = opportunity._id || opportunity.id;

    return saved.some(
      (item) => (item._id || item.id) === id
    );
  };

  const getBadgeStyle = (type) => {
    if (type === "Internship") {
      return "bg-indigo-50 text-indigo-700";
    }

    if (type === "Hackathon") {
      return "bg-purple-50 text-purple-700";
    }

    return "bg-blue-50 text-blue-700";
  };

  const getEligibilityStyle = (status) => {
    if (status === "Eligible") {
      return "bg-green-50 text-green-700 border-green-200";
    }

    if (status === "Not Eligible") {
      return "bg-red-50 text-red-700 border-red-200";
    }

    return "bg-amber-50 text-amber-700 border-amber-200";
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("All");
    setLocation("All");
  };

  const getDeadline = (deadline) => {
    if (!deadline) return "Not specified";

    const date = new Date(deadline);

    return isNaN(date.getTime())
      ? deadline
      : date.toLocaleDateString("en-IN");
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 md:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171d3b] via-[#222b55] to-[#343d70] p-8 md:p-12 shadow-xl">

          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-400/10"></div>
          <div className="absolute right-40 -bottom-32 h-64 w-64 rounded-full bg-purple-400/10"></div>

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">

            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-100">
                DISCOVER YOUR NEXT STEP
              </span>

              <h1 className="mt-5 text-3xl md:text-5xl font-extrabold text-white leading-tight">
                Explore
                <span className="block text-indigo-300">
                  Opportunities
                </span>
              </h1>

              <p className="mt-4 text-sm md:text-base leading-relaxed text-slate-300">
                Discover internships, hackathons and scholarships.
                Find opportunities that match your interests and career goals.
              </p>
            </div>

            <div className="hidden md:flex h-40 w-40 items-center justify-center rounded-full border border-white/15 bg-white/10 text-7xl shadow-xl">
              🚀
            </div>

          </div>
        </section>

        {/* Feedback */}
        {feedback && (
          <div
            role="status"
            className={`mt-5 rounded-xl border px-5 py-3 text-sm font-medium ${
              feedbackType === "success"
                ? "border-green-200 bg-green-50 text-green-700"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            {feedback}

            <button
              onClick={() => setFeedback("")}
              className="ml-3 font-bold"
              aria-label="Close message"
            >
              ×
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap gap-3">

          <button
            onClick={() => setActiveTab("For You")}
            className={`rounded-xl px-6 py-3 text-sm font-bold transition ${
              activeTab === "For You"
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            ✨ For You
          </button>

          <button
            onClick={() => setActiveTab("Browse All")}
            className={`rounded-xl px-6 py-3 text-sm font-bold transition ${
              activeTab === "Browse All"
                ? "bg-indigo-600 text-white shadow-lg"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            Browse All
          </button>

        </div>

        {/* Search and Filters */}
        <section className="mt-8">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Find Your Opportunity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and filter opportunities based on your preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Search
              </label>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title, company or skill..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                <option value="All">All Categories</option>
                <option value="Internship">Internship</option>
                <option value="Full-Time">Full-Time</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Competition">Competition</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Work Mode
              </label>

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                <option value="All">All Work Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

          </div>
        </section>

        {/* Results */}
        <section className="mt-10">

          <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                {activeTab === "For You"
                  ? "Opportunities For You"
                  : "All Opportunities"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredOpportunities.length} opportunities
              </p>
            </div>

            <button
              onClick={resetFilters}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Reset Filters ↺
            </button>

          </div>

          {loading ? (

            <div className="rounded-2xl bg-white py-16 text-center">
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600"></div>
              <p className="mt-4 text-slate-600">
                Loading opportunities...
              </p>
            </div>

          ) : filteredOpportunities.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredOpportunities.map((item) => {
                const eligibility = checkEligibility(item);
                const alreadyApplied = hasApplied(item);

                return (
                  <div
                    key={item._id || item.id}
                    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBadgeStyle(item.opportunityType)}`}>
                        {item.opportunityType}
                      </span>

                      <button
                        onClick={() => toggleSave(item)}
                        aria-label={
                          isSaved(item)
                            ? "Remove saved opportunity"
                            : "Save opportunity"
                        }
                        className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl transition ${
                          isSaved(item)
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                        }`}
                      >
                        {isSaved(item) ? "♥" : "♡"}
                      </button>

                    </div>

                    <div className="mt-5 flex-1">

                      <h3 className="text-xl font-bold leading-snug text-slate-900 group-hover:text-indigo-700">
                        {item.title}
                      </h3>

                      <p className="mt-2 font-medium text-slate-500">
                        {item.company}
                      </p>

                      <div className="mt-5 space-y-3">

                        <p className="text-sm text-slate-600">
                          📍 {item.location || "Not specified"}
                        </p>

                        <p className="text-sm text-slate-600">
                          💻 {item.workMode || "Not specified"}
                        </p>

                        <div className={`rounded-xl border px-3 py-2 text-sm font-bold ${getEligibilityStyle(eligibility.status)}`}>
                          {eligibility.status}
                        </div>

                        {eligibility.status !== "Eligible" && (
                          <ul className="space-y-1 text-xs text-slate-500">
                            {eligibility.reasons.map((reason, index) => (
                              <li key={index}>• {reason}</li>
                            ))}
                          </ul>
                        )}

                        {alreadyApplied && (
                          <div className="rounded-xl border border-green-200 bg-green-50 px-3 py-2 text-sm font-bold text-green-700">
                            ✓ Already Applied
                          </div>
                        )}

                      </div>

                      <div className="mt-5 flex flex-wrap gap-2">

                        {(item.requiredSkills || []).map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}

                      </div>

                    </div>

                    <div className="mt-7 border-t border-slate-100 pt-5">

                      <button
                        onClick={() => setSelectedOpportunity(item)}
                        className="w-full rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] py-3 font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg"
                      >
                        View Details →
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>

          ) : (

            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

              <div className="text-5xl">🔎</div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No Opportunities Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {activeTab === "For You"
                  ? "No matching eligible opportunities found. Try Browse All."
                  : "Try changing your search or filters."}
              </p>

              <button
                onClick={() => {
                  setActiveTab("Browse All");
                  resetFilters();
                }}
                className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Browse All Opportunities
              </button>

            </div>

          )}

        </section>

        {/* Details Modal */}
        {selectedOpportunity && (

          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm"
            onClick={() => setSelectedOpportunity(null)}
          >

            <div
              className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-7 shadow-2xl md:p-9"
              onClick={(e) => e.stopPropagation()}
            >

              <div className="flex items-start justify-between gap-4">

                <div>
                  <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBadgeStyle(selectedOpportunity.opportunityType)}`}>
                    {selectedOpportunity.opportunityType}
                  </span>

                  <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
                    {selectedOpportunity.title}
                  </h2>

                  <p className="mt-2 font-medium text-slate-500">
                    {selectedOpportunity.company}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedOpportunity(null)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-600 hover:bg-slate-200"
                >
                  ×
                </button>

              </div>

              <div className="mt-7 space-y-5">

                <div>
                  <h3 className="font-bold text-slate-800">
                    About this opportunity
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {selectedOpportunity.description}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Location & Work Mode
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    📍 {selectedOpportunity.location || "Not specified"}
                  </p>

                  <p className="mt-1 text-sm text-slate-600">
                    💻 {selectedOpportunity.workMode || "Not specified"}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Eligibility
                  </h3>

                  <div className={`mt-2 rounded-xl border p-3 text-sm font-bold ${getEligibilityStyle(checkEligibility(selectedOpportunity).status)}`}>
                    {checkEligibility(selectedOpportunity).status}
                  </div>

                  <ul className="mt-2 space-y-1 text-sm text-slate-600">
                    {checkEligibility(selectedOpportunity).reasons.map((reason, index) => (
                      <li key={index}>• {reason}</li>
                    ))}
                  </ul>

                  {selectedOpportunity.minCGPA != null && (
                    <p className="mt-2 text-sm text-slate-600">
                      Minimum CGPA: {selectedOpportunity.minCGPA}
                    </p>
                  )}

                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Eligible Degrees
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {(selectedOpportunity.eligibleDegrees || []).join(", ") || "All degrees"}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Eligible Branches
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {(selectedOpportunity.eligibleBranches || []).join(", ") || "All branches"}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Required Skills
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {(selectedOpportunity.requiredSkills || []).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Application Deadline
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {getDeadline(selectedOpportunity.applicationDeadline)}
                  </p>
                </div>

              </div>

              <button
                onClick={() => toggleSave(selectedOpportunity)}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] py-3 font-bold text-white transition hover:shadow-lg"
              >
                {isSaved(selectedOpportunity)
                  ? "♥ Saved Opportunity"
                  : "♡ Save Opportunity"}
              </button>

              {selectedOpportunity.applicationLink && (
                <a
                  href={selectedOpportunity.applicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block w-full rounded-xl border border-indigo-200 py-3 text-center font-bold text-indigo-700 transition hover:bg-indigo-50"
                >
                  Visit Application Website ↗
                </a>
              )}

              <button
                onClick={() => handleApply(selectedOpportunity)}
                disabled={
                  hasApplied(selectedOpportunity) ||
                  applyingId === selectedOpportunity._id ||
                  checkEligibility(selectedOpportunity).status !== "Eligible"
                }
                className={`mt-3 w-full rounded-xl py-3 font-bold transition ${
                  hasApplied(selectedOpportunity)
                    ? "cursor-not-allowed bg-green-100 text-green-700"
                    : "bg-green-600 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                }`}
              >
                {hasApplied(selectedOpportunity)
                  ? "✓ Already Applied"
                  : applyingId === selectedOpportunity._id
                    ? "Submitting..."
                    : "Mark as Applied"}
              </button>

              <p className="mt-2 text-center text-xs text-slate-500">
                After submitting your application on the external website,
                mark it as applied here to track its progress.
              </p>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}

export default Opportunities;