const mongoose = require("mongoose");

const savedOpportunitySchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        opportunity: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Opportunity",
            required: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate bookmarks by the same student
savedOpportunitySchema.index(
    { student: 1, opportunity: 1 },
    { unique: true }
);

const SavedOpportunity = mongoose.model(
    "SavedOpportunity",
    savedOpportunitySchema
);

module.exports = SavedOpportunity;