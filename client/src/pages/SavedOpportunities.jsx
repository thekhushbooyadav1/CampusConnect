import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function SavedOpportunities() {
  const [savedOpportunities, setSavedOpportunities] = useState([]);

  useEffect(() => {
    const storedOpportunities = JSON.parse(
      localStorage.getItem("savedOpportunities") || "[]"
    );

    setSavedOpportunities(storedOpportunities);
  }, []);

  const handleRemove = (id) => {
    const updatedOpportunities = savedOpportunities.filter(
      (item) => item.id !== id
    );

    setSavedOpportunities(updatedOpportunities);

    localStorage.setItem(
      "savedOpportunities",
      JSON.stringify(updatedOpportunities)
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

        {/* Header */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#171d3b] via-[#222b55] to-[#343d70] p-8 md:p-11 shadow-xl">

          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-indigo-400/10"></div>

          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <div>
              <span className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-indigo-100">
                YOUR COLLECTION
              </span>

              <h1 className="mt-5 text-3xl md:text-5xl font-extrabold text-white">
                Saved
                <span className="block text-indigo-300">
                  Opportunities
                </span>
              </h1>

              <p className="mt-4 max-w-xl text-sm md:text-base text-slate-300">
                Keep track of the opportunities that interest you.
                Your shortlisted opportunities are collected here.
              </p>
            </div>

            <div className="hidden md:flex h-36 w-36 items-center justify-center rounded-full border border-white/15 bg-white/10 text-7xl">
              🔖
            </div>

          </div>
        </section>

        {/* Section Heading */}
        <section className="mt-10">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Your Saved List
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                {savedOpportunities.length} saved opportunities
              </p>
            </div>

            <Link
              to="/opportunities"
              className="text-sm font-bold text-indigo-600 hover:text-indigo-800"
            >
              + Explore More
            </Link>

          </div>

          {/* Saved Cards */}
          {savedOpportunities.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

              {savedOpportunities.map((item) => (

                <div
                  key={item.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                >

                  <div className="flex items-center justify-between gap-3">

                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${getBadgeStyle(item.type)}`}>
                      {item.type}
                    </span>

                    <span className="text-xl text-indigo-600">
                      ♥
                    </span>

                  </div>

                  <h3 className="mt-5 text-xl font-bold text-slate-900 group-hover:text-indigo-700">
                    {item.title}
                  </h3>

                  <p className="mt-2 font-medium text-slate-500">
                    {item.company}
                  </p>

                  <div className="mt-5 space-y-3">

                    <p className="text-sm text-slate-600">
                      📍 {item.location}
                    </p>

                    <p className="text-sm text-slate-600">
                      🎯 {item.eligibility}
                    </p>

                  </div>

                  {item.skills && (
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
                  )}

                  <div className="mt-7 flex flex-col gap-3 border-t border-slate-100 pt-5">

                    <Link
                      to="/opportunities"
                      className="w-full rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] py-3 text-center font-bold text-white transition hover:shadow-lg"
                    >
                      Explore Opportunities →
                    </Link>

                    <button
                      onClick={() => handleRemove(item.id)}
                      className="w-full rounded-xl border border-red-200 py-3 font-semibold text-red-500 transition hover:bg-red-50"
                    >
                      Remove from Saved
                    </button>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            /* Empty State */
            <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">

              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-indigo-50 text-5xl">
                🔖
              </div>

              <h2 className="mt-7 text-2xl font-bold text-slate-900">
                No Saved Opportunities Yet!
              </h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-500">
                You haven't saved any opportunities yet.
                Explore internships, hackathons and scholarships
                and bookmark the ones you like.
              </p>

              <Link
                to="/opportunities"
                className="mt-7 inline-block rounded-xl bg-gradient-to-r from-[#394fba] to-[#647ce8] px-7 py-3.5 font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-1 hover:shadow-xl"
              >
                Explore Opportunities →
              </Link>

            </div>

          )}

        </section>

      </div>
    </div>
  );
}

export default SavedOpportunities;