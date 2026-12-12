
const mongoose = require("mongoose");

const placementSchema = new mongoose.Schema({

    companyName: {
        type: String,
        required: true,
        trim: true
    },

    jobRole: {
        type: String,
        required: true,
        trim: true
    },

    package: {
        type: Number
    },

    placementYear: {
        type: Number,
        required: true
    },

    experience: {
        type: String,
        required: true
    },

    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
        required: true
    }

}, { timestamps: true });

const PlacementExperience = mongoose.model(
    "PlacementExperience",
    placementSchema
);

module.exports = PlacementExperience;
