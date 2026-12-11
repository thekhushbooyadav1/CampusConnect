import { useState } from "react";
import { Link } from "react-router-dom";

function ApplicationTracker() {
  const [applications] = useState([]);

  const stats = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: "📁",
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Under Review",
      value: applications.filter((app) => app.status === "Under Review").length,
      icon: "⏳",
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Shortlisted",
      value: applications.filter((app) => app.status === "Shortlisted").length,
      icon: "⭐",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Selected",
      value: applications.filter((app) => app.status === "Selected").length,
      icon: "🎉",
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10">

        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171d3b] via-[#222b55] to-[#394b83] p-8 sm:p-10 text-white shadow-xl">
          <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-white/5"></div>
          <div className="absolute right-40 -bottom-28 h-64 w-64 rounded-full bg-indigo-400/10"></div>

          <div className="relative z-10 max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm text-indigo-100">
              Your Career Journey
            </span>

            <h1 className="mt-5 text-3xl sm:text-4xl font-bold">
              Application Tracker
            </h1>

            <p className="mt-3 text-indigo-100 leading-relaxed">
              Keep track of your applications, monitor their progress,
              and stay updated on every step of your career journey.
            </p>
          </div>

          <div className="absolute right-10 bottom-5 hidden md:block text-7xl opacity-80">
            📊
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold text-[#171d3b] mt-2">
                    {stat.value}
                  </h2>
                </div>

                <div className={`h-12 w-12 rounded-xl flex items-center justify-center text-xl ${stat.color}`}>
                  {stat.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Applications Table */}
        <div className="mt-10 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold text-[#171d3b]">
              Your Applications
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              View and manage all your submitted applications.
            </p>
          </div>

          {applications.length === 0 ? (
            <div className="py-16 px-5 text-center">

              <div className="mx-auto h-24 w-24 rounded-full bg-indigo-50 flex items-center justify-center text-5xl">
                📋
              </div>

              <h3 className="mt-6 text-xl font-bold text-[#171d3b]">
                No Applications Yet
              </h3>

              <p className="text-slate-500 mt-2 max-w-md mx-auto">
                Your application journey starts here. Explore opportunities
                and keep track of the ones you apply for.
              </p>

              <Link
                to="/opportunities"
                className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Opportunities
                <span>→</span>
              </Link>

            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left min-w-[650px]">

                <thead className="bg-slate-50 text-slate-500 text-sm">
                  <tr>
                    <th className="p-5 font-semibold">Opportunity</th>
                    <th className="p-5 font-semibold">Company</th>
                    <th className="p-5 font-semibold">Applied Date</th>
                    <th className="p-5 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {applications.map((app) => (
                    <tr key={app.id} className="border-t border-slate-100">
                      <td className="p-5 font-semibold text-[#171d3b]">
                        {app.title}
                      </td>

                      <td className="p-5 text-slate-600">
                        {app.company}
                      </td>

                      <td className="p-5 text-slate-600">
                        {app.appliedDate}
                      </td>

                      <td className="p-5">
                        <span className="px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-600">
                          {app.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          )}
        </div>

        {/* Bottom Note */}
        <div className="mt-8 rounded-2xl bg-indigo-50 border border-indigo-100 p-5 flex gap-4 items-start">
          <span className="text-2xl">💡</span>

          <div>
            <h3 className="font-semibold text-[#222b55]">
              Stay Organized
            </h3>

            <p className="text-sm text-slate-600 mt-1">
              Keep your application details updated so you never miss an
              important opportunity or status change.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ApplicationTracker;