const SavedOpportunity = require("../models/SavedOpportunity");
const Opportunity = require("../models/Opportunity");

// 1. Save Opportunity
const saveOpportunity = async (req, res) => {
    try {
        const { opportunityId } = req.body;

        // Check opportunity ID
        if (!opportunityId) {
            return res.status(400).json({
                success: false,
                message: "Opportunity ID is required."
            });
        }

        // Check whether opportunity exists
        const opportunity = await Opportunity.findById(opportunityId);

        if (!opportunity || !opportunity.isActive) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found or inactive."
            });
        }

        // Check whether already saved
        const alreadySaved = await SavedOpportunity.findOne({
            student: req.student._id,
            opportunity: opportunityId
        });

        if (alreadySaved) {
            return res.status(409).json({
                success: false,
                message: "Opportunity already saved."
            });
        }

        // Save opportunity
        const savedOpportunity = await SavedOpportunity.create({
            student: req.student._id,
            opportunity: opportunityId
        });

        return res.status(201).json({
            success: true,
            message: "Opportunity saved successfully.",
            data: savedOpportunity
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Opportunity already saved."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to save opportunity."
        });
    }
};


// 2. Get Saved Opportunities
const getSavedOpportunities = async (req, res) => {
    try {
        const savedOpportunities = await SavedOpportunity.find({
            student: req.student._id
        })
        .populate("opportunity")
        .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Saved opportunities fetched successfully.",
            data: savedOpportunities
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch saved opportunities."
        });
    }
};


// 3. Remove Saved Opportunity
const removeSavedOpportunity = async (req, res) => {
    try {
        const { opportunityId } = req.params;

        if (!opportunityId) {
            return res.status(400).json({
                success: false,
                message: "Opportunity ID is required."
            });
        }

        const savedOpportunity = await SavedOpportunity.findOneAndDelete({
            student: req.student._id,
            opportunity: opportunityId
        });

        if (!savedOpportunity) {
            return res.status(404).json({
                success: false,
                message: "Saved opportunity not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Opportunity removed from saved list."
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to remove saved opportunity."
        });
    }
};


module.exports = {
    saveOpportunity,
    getSavedOpportunities,
    removeSavedOpportunity
};