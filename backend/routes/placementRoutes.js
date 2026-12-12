const express = require("express");
const router = express.Router();

const {
    createExperience,
    getAllExperiences,
    getExperienceById
} = require("../controllers/placementController");

const authMiddleware = require("../middleware/authMiddleware");

// View all placement experiences
router.get("/", getAllExperiences);

// View one placement experience
router.get("/:id", getExperienceById);

// Create placement experience
router.post("/", authMiddleware, createExperience);

module.exports = router;