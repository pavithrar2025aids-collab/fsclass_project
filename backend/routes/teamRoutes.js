
const express = require("express");
const router = express.Router();

const {
    createTeam,
    getTeams,
    getTeamById,
    updateTeam,
    deleteTeam
} = require("../controller/teamController");

const authmiddleware = require("../middleware/authmiddleware");

// Create team
router.post("/", authmiddleware, createTeam);

// Get all teams
router.get("/", authmiddleware, getTeams);

// Get team by ID
router.get("/:id", authmiddleware, getTeamById);

// Update team
router.put("/:id", authmiddleware, updateTeam);

// Delete team
router.delete("/:id", authmiddleware, deleteTeam);

module.exports = router;