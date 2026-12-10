
const mongoose = require("mongoose");

const teamSchema = new mongoose.Schema({

    teamName: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String
    },

    projectName: {
        type: String,
        required: true
    },

    teamLeader: {
        type: String,
        required: true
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
                required: true
            },

            email: {
                type: String,
                required: true
            }
        }
    ]

}, {
    timestamps: true
});

module.exports = mongoose.model("Team", teamSchema);