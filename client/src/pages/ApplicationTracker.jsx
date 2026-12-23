import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ApplicationTracker() {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("success");
    const [updatingId, setUpdatingId] = useState(null);

    const API_URL = "https://campusconnect-oo4i.onrender.com/api";

    const getToken = () => {
        return (
            localStorage.getItem("token") ||
            sessionStorage.getItem("token")
        );
    };

    // Fetch Applications
    const fetchApplications = async () => {
        try {
            setLoading(true);

            const token = getToken();

            if (!token) {
                setMessage("Please login to view your applications.");
                setMessageType("error");
                return;
            }

            const response = await fetch(`${API_URL}/applications`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to fetch applications.");
            }

            setApplications(result.data || []);

        } catch (error) {
            setMessage(error.message);
            setMessageType("error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchApplications();
    }, []);

    // Update Application Status
    const handleStatusChange = async (applicationId, newStatus) => {
        try {
            setUpdatingId(applicationId);
            setMessage("");

            const token = getToken();

            const response = await fetch(
                `${API_URL}/applications/${applicationId}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        status: newStatus,
                    }),
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to update status.");
            }

            setMessage(result.message);
            setMessageType("success");

            await fetchApplications();

        } catch (error) {
            setMessage(error.message);
            setMessageType("error");
        } finally {
            setUpdatingId(null);
        }
    };

    // Delete Application
    const handleDelete = async (applicationId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this application?"
        );

        if (!confirmDelete) return;

        try {
            setUpdatingId(applicationId);
            setMessage("");

            const token = getToken();

            const response = await fetch(
                `${API_URL}/applications/${applicationId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const result = await response.json();

            if (!response.ok || !result.success) {
                throw new Error(result.message || "Unable to delete application.");
            }

            setMessage(result.message);
            setMessageType("success");

            await fetchApplications();

        } catch (error) {
            setMessage(error.message);
            setMessageType("error");
        } finally {
            setUpdatingId(null);
        }
    };

    // Application Statistics
    const stats = [
        {
            title: "Total Applications",
            value: applications.length,
            icon: "📁",
            color: "bg-indigo-100 text-indigo-600",
        },
        {
            title: "Under Review",
            value: applications.filter(
                (app) => app.status === "Under Review"
            ).length,
            icon: "⏳",
            color: "bg-amber-100 text-amber-600",
        },
        {
            title: "Shortlisted",
            value: applications.filter(
                (app) => app.status === "Shortlisted"
            ).length,
            icon: "⭐",
            color: "bg-purple-100 text-purple-600",
        },
        {
            title: "Selected",
            value: applications.filter(
                (app) => app.status === "Selected"
            ).length,
            icon: "🎉",
            color: "bg-green-100 text-green-600",
        },
    ];

    // Status Badge Colors
    const getStatusStyle = (status) => {
        const styles = {
            Applied: "bg-blue-100 text-blue-700",
            "Under Review": "bg-amber-100 text-amber-700",
            Shortlisted: "bg-purple-100 text-purple-700",
            Rejected: "bg-red-100 text-red-700",
            Selected: "bg-green-100 text-green-700",
        };

        return styles[status] || "bg-gray-100 text-gray-700";
    };

    // Format Date
    const formatDate = (date) => {
        if (!date) return "N/A";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-10">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 rounded-3xl bg-gradient-to-r from-indigo-950 via-blue-950 to-purple-950 p-8 text-white shadow-xl md:p-12">

                    <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-300">
                        Your Career Journey
                    </p>

                    <h1 className="mb-4 text-3xl font-bold md:text-4xl">
                        Application Tracker
                    </h1>

                    <p className="max-w-2xl text-sm leading-7 text-indigo-100 md:text-base">
                        Keep track of all your internship and job applications.
                        Monitor your progress and stay organized throughout
                        your career journey.
                    </p>

                    <Link
                        to="/opportunities"
                        className="mt-6 inline-block rounded-xl bg-white px-6 py-3 font-semibold text-indigo-950 transition hover:bg-indigo-100"
                    >
                        Explore Opportunities →
                    </Link>

                </div>

                {/* Feedback Message */}
                {message && (
                    <div
                        className={`mb-6 rounded-xl border px-5 py-4 text-sm font-medium ${
                            messageType === "success"
                                ? "border-green-200 bg-green-50 text-green-700"
                                : "border-red-200 bg-red-50 text-red-700"
                        }`}
                    >
                        {message}
                    </div>
                )}

                {/* Statistics */}
                <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="mb-5 flex items-center justify-between">

                                <div className={`rounded-xl p-3 text-2xl ${stat.color}`}>
                                    {stat.icon}
                                </div>

                            </div>

                            <h2 className="text-3xl font-bold text-slate-800">
                                {stat.value}
                            </h2>

                            <p className="mt-2 text-sm font-medium text-slate-500">
                                {stat.title}
                            </p>

                        </div>
                    ))}

                </div>

                {/* Applications Section */}
                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">

                    <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-6 sm:flex-row sm:items-center">

                        <div>
                            <h2 className="text-xl font-bold text-slate-800">
                                My Applications
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage and track your submitted applications.
                            </p>
                        </div>

                        <button
                            onClick={fetchApplications}
                            disabled={loading}
                            className="rounded-lg border border-indigo-200 px-4 py-2 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50 disabled:opacity-50"
                        >
                            {loading ? "Refreshing..." : "↻ Refresh"}
                        </button>

                    </div>

                    {/* Loading */}
                    {loading ? (
                        <div className="p-12 text-center text-slate-500">
                            Loading your applications...
                        </div>
                    ) : applications.length === 0 ? (

                        /* Empty State */
                        <div className="px-6 py-16 text-center">

                            <div className="mb-5 text-6xl">
                                📂
                            </div>

                            <h3 className="mb-3 text-xl font-bold text-slate-800">
                                No Applications Yet
                            </h3>

                            <p className="mx-auto mb-6 max-w-md text-sm leading-6 text-slate-500">
                                You haven't submitted any applications yet.
                                Explore opportunities and start your career journey!
                            </p>

                            <Link
                                to="/opportunities"
                                className="inline-block rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                            >
                                Explore Opportunities
                            </Link>

                        </div>

                    ) : (

                        /* Applications Table */
                        <div className="overflow-x-auto">

                            <table className="w-full min-w-[850px] text-left">

                                <thead className="bg-slate-50 text-sm text-slate-500">
                                    <tr>
                                        <th className="px-6 py-4 font-semibold">
                                            Opportunity
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Company
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Applied On
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Status
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Update Status
                                        </th>

                                        <th className="px-6 py-4 font-semibold">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">

                                    {applications.map((application) => {

                                        const opportunity = application.opportunity;

                                        return (
                                            <tr
                                                key={application._id}
                                                className="transition hover:bg-slate-50"
                                            >

                                                <td className="px-6 py-5">
                                                    <p className="font-semibold text-slate-800">
                                                        {opportunity?.title || "Opportunity Unavailable"}
                                                    </p>

                                                    <p className="mt-1 text-xs text-slate-500">
                                                        {opportunity?.opportunityType || "N/A"}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-5 text-sm text-slate-600">
                                                    {opportunity?.company || "N/A"}
                                                </td>

                                                <td className="px-6 py-5 text-sm text-slate-600">
                                                    {formatDate(application.appliedAt)}
                                                </td>

                                                <td className="px-6 py-5">
                                                    <span
                                                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(application.status)}`}
                                                    >
                                                        {application.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-5">

                                                    <select
                                                        value={application.status}
                                                        disabled={updatingId === application._id}
                                                        onChange={(e) =>
                                                            handleStatusChange(
                                                                application._id,
                                                                e.target.value
                                                            )
                                                        }
                                                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500 disabled:opacity-50"
                                                    >
                                                        <option value="Applied">
                                                            Applied
                                                        </option>

                                                        <option value="Under Review">
                                                            Under Review
                                                        </option>

                                                        <option value="Shortlisted">
                                                            Shortlisted
                                                        </option>

                                                        <option value="Rejected">
                                                            Rejected
                                                        </option>

                                                        <option value="Selected">
                                                            Selected
                                                        </option>

                                                    </select>

                                                </td>

                                                <td className="px-6 py-5">

                                                    <button
                                                        onClick={() =>
                                                            handleDelete(application._id)
                                                        }
                                                        disabled={updatingId === application._id}
                                                        className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                                                    >
                                                        {updatingId === application._id
                                                            ? "Please wait..."
                                                            : "Delete"}
                                                    </button>

                                                </td>

                                            </tr>
                                        );
                                    })}

                                </tbody>

                            </table>

                        </div>
                    )}

                </div>

                {/* Bottom Note */}
                <div className="mt-8 rounded-2xl border border-indigo-100 bg-indigo-50 p-6">

                    <h3 className="mb-2 font-bold text-indigo-950">
                        💡 Stay Organized
                    </h3>

                    <p className="text-sm leading-6 text-indigo-800">
                        Keep your application progress updated and regularly
                        check your opportunities. Staying organized helps
                        you manage your career journey effectively.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default ApplicationTracker;