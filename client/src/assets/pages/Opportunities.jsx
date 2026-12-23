function Opportunities() {
    return (
        <div className="min-h-screen bg-slate-50 px-8 py-10">

            {/* Page Heading */}
            <div className="max-w-7xl mx-auto">

                <h1 className="text-3xl font-bold text-slate-900">
                    Explore Opportunities
                </h1>

                <p className="text-gray-500 mt-2">
                    Discover internships, hackathons, scholarships and more.
                </p>

                {/* Search Bar */}
                <div className="mt-8">
                    <input
                        type="text"
                        placeholder="Search opportunities..."
                        className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Opportunity Categories */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-xl font-semibold">
                            Internships
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Find internship opportunities.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-xl font-semibold">
                            Hackathons
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Participate in exciting hackathons.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <h2 className="text-xl font-semibold">
                            Scholarships
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Explore scholarship opportunities.
                        </p>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default Opportunities;