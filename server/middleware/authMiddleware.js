const jwt = require("jsonwebtoken");
const Student = require("../models/Student");

// Authentication Middleware
const protect = async (req, res, next) => {
    try {
        // 1. Get token from request header
        const authHeader = req.headers.authorization;

        // 2. Check whether token exists
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                success: false,
                message: "Access denied. Please login first."
            });
        }

        // 3. Extract token
        const token = authHeader.split(" ")[1];

        // 4. Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 5. Find student using token ID
        const student = await Student.findById(decoded.id);

        if (!student) {
            return res.status(401).json({
                success: false,
                message: "Student not found. Please login again."
            });
        }

        // 6. Attach student to request
        req.student = student;

        // 7. Move to next middleware/controller
        next();

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: "Invalid or expired token. Please login again."
        });
    }
};

module.exports = protect;