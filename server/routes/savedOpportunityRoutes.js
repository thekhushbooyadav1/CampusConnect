const express = require("express");
const router = express.Router();

const {
    saveOpportunity,
    getSavedOpportunities,
    removeSavedOpportunity
} = require("../controllers/savedOpportunityController");

const protect = require("../middleware/authMiddleware");

// Save an opportunity
router.post("/", protect, saveOpportunity);

// Get all saved opportunities
router.get("/", protect, getSavedOpportunities);

// Remove a saved opportunity
router.delete("/:opportunityId", protect, removeSavedOpportunity);

module.exports = router;