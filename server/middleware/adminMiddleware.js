const admin = (req, res, next) => {
    // Check whether user is logged in
    if (!req.student) {
        return res.status(401).json({
            success: false,
            message: "Authentication required."
        });
    }

    // Check whether logged-in user is admin
    if (req.student.role.toLowerCase() !== "admin") {
        return res.status(403).json({
            success: false,
            message: "Access denied. Admin only."
        });
    }

    // Allow admin to continue
    next();
};

module.exports = admin;