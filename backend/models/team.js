
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema(
    {
        teamName: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            trim: true
        },

        // Kept for compatibility with existing team records
        projectName: {
            type: String,
            trim: true,
            default: ""
        },

        // Actual Project relationship using MongoDB ID
        projectId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Project",
            default: null
        },

        teamLeader: {
            type: String,
            required: true,
            trim: true
        },

        teamLeaderEmail: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        members: [
            {
                name: {
                    type: String,
                    required: true,
                    trim: true
                },

                email: {
                    type: String,
                    required: true,
                    trim: true,
                    lowercase: true
                }
            }
        ]
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Team", teamSchema);