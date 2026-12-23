function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">

            <h1 className="text-8xl font-bold text-blue-600">
                404
            </h1>

            <h2 className="text-3xl font-semibold mt-4">
                Page Not Found
            </h2>

            <p className="text-gray-500 mt-3">
                Oops! The page you are looking for doesn't exist.
            </p>

            <a
                href="/"
                className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
            >
                Go to Home
            </a>

        </div>
    );
}

export default NotFound;