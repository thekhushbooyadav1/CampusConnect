import { useState } from "react";

const opportunities = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "Example Company",
    type: "Internship",
    location: "Remote",
    eligibility: "Check official criteria",
    description:
      "An opportunity to explore software engineering, work on technical tasks and gain practical experience.",
    skills: ["Programming", "Problem Solving", "DSA"],
    deadline: "Check official website",
  },
  {
    id: 2,
    title: "National Hackathon",
    company: "Example Organization",
    type: "Hackathon",
    location: "Online",
    eligibility: "Check official criteria",
    description:
      "Participate in a team-based innovation challenge and develop creative solutions to real-world problems.",
    skills: ["Teamwork", "Problem Solving", "Development"],
    deadline: "Check official website",
  },
  {
    id: 3,
    title: "Student Scholarship",
    company: "Example Foundation",
    type: "Scholarship",
    location: "India",
    eligibility: "Check official criteria",
    description:
      "Explore a scholarship opportunity for students. Review the official eligibility requirements before applying.",
    skills: ["Academic Performance"],
    deadline: "Check official website",
  },
  {
    id: 4,
    title: "Frontend Developer Intern",
    company: "Example Tech",
    type: "Internship",
    location: "Hybrid",
    eligibility: "Check official criteria",
    description:
      "Explore frontend development and learn how modern web applications are designed and developed.",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    deadline: "Check official website",
  },
  {
    id: 5,
    title: "Innovation Challenge",
    company: "Example Community",
    type: "Hackathon",
    location: "On-site",
    eligibility: "Check official criteria",
    description:
      "Work with other participants to develop innovative ideas and present your solutions.",
    skills: ["Innovation", "Teamwork", "Development"],
    deadline: "Check official website",
  },
  {
    id: 6,
    title: "Research Internship",
    company: "Example Research Group",
    type: "Internship",
    location: "Remote",
    eligibility: "Check official criteria",
    description:
      "Explore research-oriented work and develop your understanding of technical concepts.",
    skills: ["Research", "Programming", "Analysis"],
    deadline: "Check official website",
  },
];

function Opportunities() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [location, setLocation] = useState("All");
  const [saved, setSaved] = useState([]);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);

  const filteredOpportunities = opportunities.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.skills.some((skill) =>
        skill.toLowerCase().includes(search.toLowerCase())
      );

    const matchesCategory =
      category === "All" || item.type === category;

    const matchesLocation =
      location === "All" || item.location === location;

    return matchesSearch && matchesCategory && matchesLocation;
  });

  const toggleSave = (id) => {
    setSaved((prev) =>
      prev.includes(id)
        ? prev.filter((itemId) => itemId !== id)
        : [...prev, id]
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

        {/* Search and Filters */}
        <section className="mt-10">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Find Your Opportunity
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search and filter opportunities based on your preferences.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-3">

            {/* Search */}
            <div className="md:col-span-1">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Search
              </label>

              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg">
                  🔍
                </span>

                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search title, company or skill..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

            {/* Category Filter */}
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
                <option value="Hackathon">Hackathon</option>
                <option value="Scholarship">Scholarship</option>
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Location
              </label>

              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
              >
                <option value="All">All Locations</option>
                <option value="Remote">Remote</option>
                <option value="Online">Online</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
                <option value="India">India</option>
              </select>
            </div>

          </div>
        </section>

        {/* Results Heading */}
        <section className="mt-10">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Available Opportunities
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Showing {filteredOpportunities.length} opportunities
              </p>
            </div>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
                setLocation("All");
              }}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Reset Filters ↺
            </button>

          </div>

          {/* Opportunity Cards */}
          {filteredOpportunities.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

              {filteredOpportunities.map((item) => (

                <div
                  key={item.id}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl"
                >

                  {/* Card Top */}
                  <div className="flex items-start justify-between gap-3">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBadgeStyle(item.type)}`}>
                      {item.type}
                    </span>

                    <button
                      onClick={() => toggleSave(item.id)}
                      aria-label={saved.includes(item.id) ? "Remove saved opportunity" : "Save opportunity"}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl text-xl transition ${
                        saved.includes(item.id)
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-slate-100 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
                      }`}
                    >
                      {saved.includes(item.id) ? "♥" : "♡"}
                    </button>

                  </div>

                  {/* Card Details */}
                  <div className="mt-5 flex-1">

                    <h3 className="text-xl font-bold leading-snug text-slate-900 group-hover:text-indigo-700">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-medium text-slate-500">
                      {item.company}
                    </p>

                    <div className="mt-5 space-y-3">

                      <p className="flex items-center gap-3 text-sm text-slate-600">
                        <span>📍</span>
                        {item.location}
                      </p>

                      <p className="flex items-center gap-3 text-sm text-slate-600">
                        <span>🎯</span>
                        {item.eligibility}
                      </p>

                    </div>

                    {/* Skills */}
                    <div className="mt-5 flex flex-wrap gap-2">

                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                        >
                          {skill}
                        </span>
                      ))}

                    </div>

                  </div>

                  {/* Card Buttons */}
                  <div className="mt-7 border-t border-slate-100 pt-5">

                    <button
                      onClick={() => setSelectedOpportunity(item)}
                      className="w-full rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] py-3 font-bold text-white shadow-md shadow-indigo-100 transition hover:-translate-y-0.5 hover:shadow-lg"
                    >
                      View Details →
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

              <div className="text-5xl">🔎</div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                No Opportunities Found
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Try changing your search or filters.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                  setLocation("All");
                }}
                className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
              >
                Clear Filters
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
                  <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBadgeStyle(selectedOpportunity.type)}`}>
                    {selectedOpportunity.type}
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
                    Location
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    📍 {selectedOpportunity.location}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Eligibility
                  </h3>

                  <p className="mt-2 text-sm text-slate-600">
                    {selectedOpportunity.eligibility}
                  </p>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Skills
                  </h3>

                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedOpportunity.skills.map((skill) => (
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
                    {selectedOpportunity.deadline}
                  </p>
                </div>

              </div>

              <button
                onClick={() => toggleSave(selectedOpportunity.id)}
                className="mt-8 w-full rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] py-3 font-bold text-white transition hover:shadow-lg"
              >
                {saved.includes(selectedOpportunity.id)
                  ? "♥ Saved Opportunity"
                  : "♡ Save Opportunity"}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                This is sample opportunity data. Verify details on the official website.
              </p>

            </div>

          </div>

        )}

      </div>
    </div>
  );
}

export default Opportunities;