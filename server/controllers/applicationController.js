const Application = require("../models/Application");
const Opportunity = require("../models/Opportunity");

// 1. Apply for an Opportunity
const createApplication = async (req, res) => {
    try {
        const { opportunityId } = req.body;

        if (!opportunityId) {
            return res.status(400).json({
                success: false,
                message: "Please provide an opportunity ID."
            });
        }

        // Check whether opportunity exists and is active
        const opportunity = await Opportunity.findOne({
            _id: opportunityId,
            isActive: true
        });

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found or is no longer active."
            });
        }

        // Check duplicate application
        const existingApplication = await Application.findOne({
            student: req.student._id,
            opportunity: opportunityId
        });

        if (existingApplication) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this opportunity."
            });
        }

        // Create application
        const application = await Application.create({
            student: req.student._id,
            opportunity: opportunityId
        });

        return res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            data: application
        });

    } catch (error) {
        console.error("Create Application Error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "You have already applied for this opportunity."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to submit application. Please try again."
        });
    }
};


// 2. Get Logged-in Student's Applications
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.student._id
        })
            .populate("opportunity")
            .sort({ appliedAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Applications fetched successfully!",
            count: applications.length,
            data: applications
        });

    } catch (error) {
        console.error("Get Applications Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch applications. Please try again."
        });
    }
};


// 3. Update Application Status
const updateApplicationStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        const allowedStatuses = [
            "Applied",
            "Under Review",
            "Shortlisted",
            "Rejected",
            "Selected"
        ];

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Please provide application status."
            });
        }

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid application status."
            });
        }

        const application = await Application.findOne({
            _id: id,
            student: req.student._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        application.status = status;

        await application.save();

        return res.status(200).json({
            success: true,
            message: "Application status updated successfully!",
            data: application
        });

    } catch (error) {
        console.error("Update Application Error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update application. Please try again."
        });
    }
};


// 4. Delete Application
const deleteApplication = async (req, res) => {
    try {
        const { id } = req.params;

        const application = await Application.findOneAndDelete({
            _id: id,
            student: req.student._id
        });

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Application deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Application Error:", error);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid application ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to delete application. Please try again."
        });
    }
};


module.exports = {
    createApplication,
    getMyApplications,
    updateApplicationStatus,
    deleteApplication
};