const express = require("express");
const router = express.Router();

const { createOpportunity , getAllOpportunities,  getSingleOpportunity , updateOpportunity , deleteOpportunity, getEligibleOpportunities} = require("../controllers/opportunityController");
const protect = require("../middleware/authMiddleware"); 
const admin = require("../middleware/adminMiddleware");

// Create Opportunity
router.post("/",protect,admin, createOpportunity);
router.get("/eligible", protect, getEligibleOpportunities);
// Get All Opportunities
router.get("/", getAllOpportunities);
router.get("/:id", getSingleOpportunity);

router.put("/:id",protect,admin,  updateOpportunity);
router.delete("/:id",protect,admin,  deleteOpportunity);

module.exports = router;