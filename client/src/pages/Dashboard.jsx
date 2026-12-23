import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = "https://campusconnect-oo4i.onrender.com/api";

function Dashboard() {
  const [statsData, setStatsData] = useState({
    opportunities: 0,
    saved: 0,
    applications: 0,
  });

  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState("");

  // Fetch dashboard data
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const token =
          localStorage.getItem("token") ||
          sessionStorage.getItem("token");

        // 1. Fetch opportunities
        const opportunityResponse = await fetch(
          `${API_URL}/opportunities`
        );

        const opportunityResult = await opportunityResponse.json();

        if (!opportunityResponse.ok || !opportunityResult.success) {
          throw new Error(
            opportunityResult.message ||
              "Unable to fetch opportunities."
          );
        }

        const opportunities = Array.isArray(opportunityResult.data)
          ? opportunityResult.data
          : [];

        // 2. Fetch saved opportunities
        let savedOpportunities = [];

        try {
          const stored = JSON.parse(
            localStorage.getItem("savedOpportunities") || "[]"
          );

          savedOpportunities = Array.isArray(stored) ? stored : [];
        } catch {
          savedOpportunities = [];
        }

        // 3. Fetch applications
        let applications = [];

        if (token) {
          const applicationResponse = await fetch(
            `${API_URL}/applications`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          const applicationResult = await applicationResponse.json();

          if (
            !applicationResponse.ok ||
            !applicationResult.success
          ) {
            throw new Error(
              applicationResult.message ||
                "Unable to fetch applications."
            );
          }

          applications = Array.isArray(applicationResult.data)
            ? applicationResult.data
            : [];
        }

        // Update dashboard counts
        setStatsData({
          opportunities: opportunities.length,
          saved: savedOpportunities.length,
          applications: applications.length,
        });

      } catch (error) {
        setFeedback(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Available Opportunities",
      value: statsData.opportunities,
      icon: "💼",
      description: "Explore internships & more",
      link: "/opportunities",
    },
    {
      title: "Saved Opportunities",
      value: statsData.saved,
      icon: "🔖",
      description: "Your shortlisted opportunities",
      link: "/savedOpportunities",
    },
    {
      title: "Applications",
      value: statsData.applications,
      icon: "📄",
      description: "Track your applications",
      link: "/applicationtracker",
    },
  ];

  const quickActions = [
    {
      title: "Explore Opportunities",
      description: "Find internships, hackathons and more.",
      icon: "🚀",
      link: "/opportunities",
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      title: "My Profile",
      description: "Manage your academic details and skills.",
      icon: "👤",
      link: "/profile",
      color: "bg-purple-50 text-purple-600",
    },
    {
      title: "Saved Opportunities",
      description: "Revisit opportunities you have saved.",
      icon: "🔖",
      link: "/savedOpportunities",
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Application Tracker",
      description: "Keep track of your application journey.",
      icon: "📊",
      link: "/applicationtracker",
      color: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 md:px-8">

      <div className="max-w-7xl mx-auto">

        {/* Welcome Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171d3b] via-[#222b55] to-[#343d70] p-7 md:p-11 shadow-xl">

          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-400/10"></div>
          <div className="absolute right-48 -bottom-32 h-64 w-64 rounded-full bg-purple-400/10"></div>

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-8">

            <div className="max-w-2xl">

              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-indigo-100">
                STUDENT DASHBOARD
              </span>

              <h1 className="mt-5 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-white">
                Welcome to Your
                <span className="block text-indigo-300">
                  CampusConnect!
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm md:text-base leading-relaxed text-slate-300">
                Your journey towards exciting internships, hackathons and
                career opportunities starts here. Discover possibilities
                and take your next step.
              </p>

              <div className="mt-7 flex flex-wrap gap-4">

                <Link
                  to="/opportunities"
                  className="rounded-xl bg-white px-6 py-3 font-bold text-[#252e60] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                  Explore Opportunities →
                </Link>

                <Link
                  to="/profile"
                  className="rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white transition hover:bg-white/20"
                >
                  Complete Profile
                </Link>

              </div>
            </div>

            <div className="hidden md:flex h-48 w-48 lg:h-56 lg:w-56 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-8xl shadow-2xl">
              🎓
            </div>

          </div>
        </section>

        {/* Feedback */}
        {feedback && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-5 py-3 text-sm font-medium text-red-700">
            {feedback}
          </div>
        )}

        {/* Dashboard Heading */}
        <section className="mt-10">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Your Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              A quick look at your CampusConnect activity.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {stats.map((stat) => (
              <Link
                to={stat.link}
                key={stat.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
              >

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      {stat.title}
                    </p>

                    <h3 className="mt-3 text-4xl font-extrabold text-slate-900">
                      {loading ? "..." : stat.value}
                    </h3>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-3xl transition group-hover:scale-110">
                    {stat.icon}
                  </div>

                </div>

                <p className="mt-4 text-sm text-slate-400">
                  {stat.description}
                </p>

              </Link>
            ))}

          </div>

          <p className="mt-4 text-xs text-slate-400">
            {loading
              ? "Fetching your activity..."
              : "Your dashboard is showing the latest available data."}
          </p>

        </section>

        {/* Quick Actions */}
        <section className="mt-12">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              Quick Access
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Everything you need, just one click away.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {quickActions.map((action) => (
              <Link
                to={action.link}
                key={action.title}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${action.color}`}>
                  {action.icon}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {action.description}
                </p>

                <span className="mt-5 inline-block text-sm font-bold text-indigo-600 transition group-hover:translate-x-1">
                  Open →
                </span>

              </Link>
            ))}

          </div>

        </section>

        {/* Explore Opportunities Banner */}
        <section className="mt-12 overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-purple-50 p-7 md:p-10">

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">

            <div className="max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
                Your Next Opportunity Awaits
              </span>

              <h2 className="mt-3 text-2xl md:text-3xl font-extrabold text-slate-900">
                Ready to take the next step?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
                Explore opportunities that match your academic background,
                interests and career goals.
              </p>

            </div>

            <Link
              to="/opportunities"
              className="shrink-0 rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] px-7 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              Discover Now →
            </Link>

          </div>

        </section>

        {/* Bottom Note */}
        <div className="mt-10 text-center">
          <p className="text-sm text-slate-400">
            Keep learning. Keep exploring. Keep growing with CampusConnect.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;