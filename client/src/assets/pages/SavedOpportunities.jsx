import { Link } from "react-router-dom";

function SavedOpportunities() {
    return (
        <div className="min-h-screen bg-slate-50 px-8 py-10">

            <div className="max-w-7xl mx-auto">

                {/* Page Heading */}
                <h1 className="text-3xl font-bold text-slate-900">
                    Saved Opportunities
                </h1>

                <p className="text-gray-500 mt-2">
                    Keep track of opportunities you are interested in.
                </p>

                {/* Empty State */}
                <div className="bg-white rounded-xl shadow-sm p-12 mt-8 text-center">

                    <div className="text-5xl mb-4">
                        ⭐
                    </div>

                    <h2 className="text-xl font-semibold text-slate-800">
                        No Saved Opportunities Yet
                    </h2>

                    <p className="text-gray-500 mt-2">
                        You haven't saved any opportunities.
                        Explore opportunities and save the ones you like.
                    </p>

                    <Link
                        to="/opportunities"
                        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        Explore Opportunities
                    </Link>

                </div>

            </div>

        </div>
    );
}

export default SavedOpportunities;