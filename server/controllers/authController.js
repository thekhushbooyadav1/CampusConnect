
const Student = require("../models/Student");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Helper: Validate email
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Helper: Remove password from student data
const removePassword = (student) => {
    const studentData = student.toObject();
    delete studentData.password;
    return studentData;
};


// ==========================================
// STUDENT SIGNUP
// ==========================================

const signup = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            college,
            degree,
            branch,
            currentYear,
            graduationYear,
            cgpa,
            skills,
            interests
        } = req.body || {};

        // Required fields validation
        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !college?.trim() ||
            !degree?.trim() ||
            !branch?.trim() ||
            currentYear === undefined ||
            currentYear === null ||
            graduationYear === undefined ||
            graduationYear === null
        ) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields."
            });
        }

        // Email validation
        const normalizedEmail = email.trim().toLowerCase();

        if (!isValidEmail(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        // Password validation
        if (typeof password !== "string" || password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long."
            });
        }

        // Check current year
        if (![1, 2, 3, 4].includes(Number(currentYear))) {
            return res.status(400).json({
                success: false,
                message: "Current year must be between 1 and 4."
            });
        }

        // Check graduation year
        if (
            !Number.isInteger(Number(graduationYear)) ||
            Number(graduationYear) < 2020
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid graduation year."
            });
        }

        // Check CGPA if provided
        if (
            cgpa !== undefined &&
            cgpa !== null &&
            cgpa !== "" &&
            (
                !Number.isFinite(Number(cgpa)) ||
                Number(cgpa) < 0 ||
                Number(cgpa) > 10
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "CGPA must be between 0 and 10."
            });
        }

        // Check existing student
        const existingStudent = await Student.findOne({
            email: normalizedEmail
        });

        if (existingStudent) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create student
        // Role is intentionally not accepted from req.body.
        const student = await Student.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            college: college.trim(),
            degree: degree.trim(),
            branch: branch.trim(),
            currentYear: Number(currentYear),
            graduationYear: Number(graduationYear),
            cgpa: cgpa === "" || cgpa === undefined ? undefined : cgpa,
            skills: skills || [],
            interests: interests || []
        });

        return res.status(201).json({
            success: true,
            message: "Account created successfully!",
            data: removePassword(student)
        });

    } catch (error) {
        console.error("Signup Error:", error);

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered."
            });
        }

        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};


// ==========================================
// STUDENT LOGIN
// ==========================================

const login = async (req, res) => {
    try {
        const { email, password } = req.body || {};

        // Required fields
        if (
            typeof email !== "string" ||
            !email.trim() ||
            typeof password !== "string" ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required."
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (!isValidEmail(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing.");

            return res.status(500).json({
                success: false,
                message: "Server authentication configuration error."
            });
        }

        // Find student and include password
        const student = await Student.findOne({
            email: normalizedEmail
        }).select("+password");

        if (!student) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Verify password
        const isPasswordCorrect = await bcrypt.compare(
            password,
            student.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password."
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: student._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful!",
            data: {
                token,
                student: removePassword(student)
            }
        });

    } catch (error) {
        console.error("Login Error:", error);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};


// ==========================================
// GET STUDENT PROFILE
// ==========================================

const getProfile = async (req, res) => {
    try {
        const student = req.student;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully!",
            data: removePassword(student)
        });

    } catch (error) {
        console.error("Get Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch profile. Please try again."
        });
    }
};


// ==========================================
// UPDATE STUDENT PROFILE
// ==========================================

const updateProfile = async (req, res) => {
    try {
        const student = req.student;

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found."
            });
        }

        const allowedFields = [
            "name",
            "college",
            "degree",
            "branch",
            "currentYear",
            "graduationYear",
            "cgpa",
            "skills",
            "interests"
        ];

        const updates = Object.keys(req.body || {});

        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide at least one field to update."
            });
        }

        // Only permitted fields can be updated
        const isValidOperation = updates.every(field =>
            allowedFields.includes(field)
        );

        if (!isValidOperation) {
            return res.status(400).json({
                success: false,
                message: "You are trying to update an invalid field."
            });
        }

        // Validate string fields
        const stringFields = [
            "name",
            "college",
            "degree",
            "branch"
        ];

        for (const field of stringFields) {
            if (updates.includes(field)) {
                if (
                    typeof req.body[field] !== "string" ||
                    !req.body[field].trim()
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `${field} cannot be empty.`
                    });
                }

                student[field] = req.body[field].trim();
            }
        }

        // Validate current year
        if (updates.includes("currentYear")) {
            const year = Number(req.body.currentYear);

            if (![1, 2, 3, 4].includes(year)) {
                return res.status(400).json({
                    success: false,
                    message: "Current year must be between 1 and 4."
                });
            }

            student.currentYear = year;
        }

        // Validate graduation year
        if (updates.includes("graduationYear")) {
            const year = Number(req.body.graduationYear);

            if (
                !Number.isInteger(year) ||
                year < 2020
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide a valid graduation year."
                });
            }

            student.graduationYear = year;
        }

        // Validate CGPA
        if (updates.includes("cgpa")) {
            const cgpa = req.body.cgpa;

            if (
                cgpa !== null &&
                (
                    cgpa === "" ||
                    !Number.isFinite(Number(cgpa)) ||
                    Number(cgpa) < 0 ||
                    Number(cgpa) > 10
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: "CGPA must be between 0 and 10."
                });
            }

            student.cgpa = cgpa === null ? undefined : Number(cgpa);
        }

        // Validate skills and interests
        for (const field of ["skills", "interests"]) {
            if (updates.includes(field)) {
                if (
                    !Array.isArray(req.body[field]) ||
                    !req.body[field].every(
                        item => typeof item === "string"
                    )
                ) {
                    return res.status(400).json({
                        success: false,
                        message: `${field} must be an array of strings.`
                    });
                }

                student[field] = req.body[field].map(item => item.trim());
            }
        }

        await student.save();

        return res.status(200).json({
            success: true,
            message: "Profile updated successfully!",
            data: removePassword(student)
        });

    } catch (error) {
        console.error("Update Profile Error:", error);

        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update profile. Please try again."
        });
    }
};


// ==========================================
// CHANGE STUDENT PASSWORD
// ==========================================

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body || {};

        // Required fields
        if (
            typeof currentPassword !== "string" ||
            !currentPassword ||
            typeof newPassword !== "string" ||
            !newPassword
        ) {
            return res.status(400).json({
                success: false,
                message: "Current password and new password are required."
            });
        }

        // Validate new password
        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "New password must contain at least 8 characters."
            });
        }

        const student = await Student.findById(req.student._id)
            .select("+password");

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student not found."
            });
        }

        // Verify current password
        const isPasswordCorrect = await bcrypt.compare(
            currentPassword,
            student.password
        );

        if (!isPasswordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Current password is incorrect."
            });
        }

        // Prevent reusing old password
        const isSamePassword = await bcrypt.compare(
            newPassword,
            student.password
        );

        if (isSamePassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different from current password."
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        student.password = hashedPassword;
        await student.save();

        return res.status(200).json({
            success: true,
            message: "Password changed successfully. Please login again."
        });

    } catch (error) {
        console.error("Change Password Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to change password. Please try again."
        });
    }
};


// ==========================================
// EXPORT CONTROLLER
// ==========================================

module.exports = {
    signup,
    login,
    getProfile,
    updateProfile,
    changePassword
};