const express = require("express");
const router = express.Router();



const { signup, login, getProfile ,updateProfile ,changePassword} = require("../controllers/authController");
const protect = require("../middleware/authMiddleware")
router.post("/signup", signup);
router.post("/login", login);
// Get Student Profile

router.get("/test", protect, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Authentication successful!",
        data: {
            name: req.student.name,
            email: req.student.email
        }
    });
});

router.get("/profile", protect, getProfile); 

// Update Student Profile
router.put("/profile", protect, updateProfile); 
router.put("/change-password", protect, changePassword); 

module.exports = router;