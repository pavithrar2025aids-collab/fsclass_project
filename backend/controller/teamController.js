const Team = require("../models/team");

// Create Team

const createTeam = async (req, res, next) => {
    try {
        const {
            teamName,
            description,
            projectName,
            teamLeader,
            teamLeaderEmail,
            members
        } = req.body;

        const team = await Team.create({
            teamName,
            description,
            projectName,
            teamLeader,
            teamLeaderEmail,
            members
        });

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            team
        });

    } catch (error) {
        next(error);
    }
};

// Get All Teams
const getTeams = async (req, res, next) => {
    try {
        const teams = await Team.find();

        res.status(200).json({
            success: true,
            teams
        });

    } catch (error) {
        next(error);
    }
};

// Get Single Team
const getTeamById = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            team
        });

    } catch (error) {
        next(error);
    }
};

// Update Team
const updateTeam = async (req, res, next) => {
    try {
        const team = await Team.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            team
        });

    } catch (error) {
        next(error);
    }
};

// Delete Team
const deleteTeam = async (req, res, next) => {
    try {
        const team = await Team.findByIdAndDelete(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Team deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createTeam,
    getTeams,
    getTeamById,
    updateTeam,
    deleteTeam
};