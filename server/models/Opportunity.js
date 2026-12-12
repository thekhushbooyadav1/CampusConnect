const mongoose = require("mongoose");

const opportunitySchema = new mongoose.Schema(
    {
        // Basic Opportunity Details
        title: {
            type: String,
            required: true,
            trim: true
        },

        company: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        opportunityType: {
            type: String,
            enum: ["Internship", "Full-Time", "Hackathon", "Competition", "Other"],
            required: true
        },

        // Work Details
        location: {
            type: String,
            default: "Not Specified"
        },

        workMode: {
            type: String,
            enum: ["Remote", "On-site", "Hybrid"],
            required: true
        },

        // Eligibility Criteria
        eligibleDegrees: {
            type: [String],
            default: []
        },

        eligibleBranches: {
            type: [String],
            default: []
        },

        eligibleYears: {
            type: [Number],
            default: []
        },

        eligibleGraduationYears: {
            type: [Number],
            default: []
        },

        minCGPA: {
            type: Number,
            default: 0
        },

        requiredSkills: {
            type: [String],
            default: []
        },

        // Application Details
        applicationDeadline: {
            type: Date,
            required: true
        },

        applicationLink: {
            type: String,
            required: true
        },

        // Opportunity Status
        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Opportunity = mongoose.model("Opportunity", opportunitySchema);

module.exports = Opportunity;