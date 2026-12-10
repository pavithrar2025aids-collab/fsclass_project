
const express = require("express");
const router = express.Router();

const {
    createTeam,
    getTeams,
    getTeamById,
    updateTeam,
    deleteTeam
} = require("../controllers/teamController");

const authmiddleware = require("../middleware/authmiddleware");

// Create a team
router.post("/", authmiddleware, createTeam);

// Get all teams
router.get("/", authmiddleware, getTeams);

// Get a single team
router.get("/:id", authmiddleware, getTeamById);

// Update a team
router.put("/:id", authmiddleware, updateTeam);

// Delete a team
router.delete("/:id", authmiddleware, deleteTeam);

module.exports = router;