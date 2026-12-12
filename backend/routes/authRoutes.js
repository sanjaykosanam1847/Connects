
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

// Import controller functions
const {
    registerStudent,
    loginStudent
} = require("../controllers/authController");

// Import authentication middleware


// Student registration API
router.post("/register", registerStudent);

// Student login API
router.post("/login", loginStudent);

// Protected profile API
router.get("/profile", authMiddleware, (req, res) => {
    res.status(200).json({
        message: "Authentication successful!",
        studentId: req.studentId
    });
});

module.exports = router;
