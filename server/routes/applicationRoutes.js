const express = require("express");
const router = express.Router();

const {
    createApplication,
    getMyApplications,
    updateApplicationStatus,
    deleteApplication
} = require("../controllers/applicationController");

const protect = require("../middleware/authMiddleware");

// Apply for an opportunity
router.post("/", protect, createApplication);

// Get logged-in student's applications
router.get("/", protect, getMyApplications);

// Update application status
router.put("/:id", protect, updateApplicationStatus);

// Delete an application
router.delete("/:id", protect, deleteApplication);

module.exports = router;