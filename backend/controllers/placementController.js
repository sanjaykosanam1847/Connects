
const PlacementExperience = require("../models/PlacementExperience");

const createExperience = async (req, res) => {
    try {
        const {
            companyName,
            jobRole,
            package: salaryPackage,
            placementYear,
            experience
        } = req.body;

        // Check required fields
        if (!companyName || !jobRole || !placementYear || !experience) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Create placement experience
        const newExperience = await PlacementExperience.create({
            companyName,
            jobRole,
            package: salaryPackage,
            placementYear,
            experience,
            student: req.studentId
        });

        res.status(201).json({
            message: "Placement experience posted successfully",
            experience: newExperience
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = { createExperience };

const getAllExperiences = async (req, res) => {
    try {
        const experiences = await PlacementExperience.find()
            .populate("student", "name college")
            .sort({ createdAt: -1 });

        res.status(200).json({
            message: "Placement experiences fetched successfully",
            count: experiences.length,
            experiences: experiences
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};
const getExperienceById = async (req, res) => {
    try {
        const experience = await PlacementExperience.findById(req.params.id)
            .populate("student", "name college");

        if (!experience) {
            return res.status(404).json({
                message: "Placement experience not found"
            });
        }

        res.status(200).json({
            message: "Placement experience fetched successfully",
            experience: experience
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = {
    createExperience,
    getAllExperiences,
    getExperienceById
};
