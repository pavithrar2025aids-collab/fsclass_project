
const Team = require("../models/team");
const Project = require("../models/project");
const mongoose = require("mongoose");

// Create team
const createTeam = async (req, res, next) => {
    try {
        const {
            teamName,
            description,
            projectName,
            projectId,
            teamLeader,
            teamLeaderEmail,
            members
        } = req.body;

        let selectedProject = null;

        if (projectId) {
            if (!mongoose.Types.ObjectId.isValid(projectId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid project ID"
                });
            }

            selectedProject = await Project.findById(projectId);

            if (!selectedProject) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found"
                });
            }

            if (selectedProject.teamId) {
                return res.status(400).json({
                    success: false,
                    message: "This project already has a team assigned"
                });
            }
        }

        const team = await Team.create({
            teamName,
            description,
            projectName: selectedProject
                ? selectedProject.projectName
                : projectName || "",
            projectId: selectedProject ? selectedProject._id : null,
            teamLeader,
            teamLeaderEmail,
            members
        });

        if (selectedProject) {
            selectedProject.teamId = team._id;
            await selectedProject.save();
        }

        res.status(201).json({
            success: true,
            message: "Team created successfully",
            team
        });

    } catch (error) {
        next(error);
    }
};

// Get all teams
const getTeams = async (req, res, next) => {
    try {
        const teams = await Team.find()
            .populate("projectId", "projectName");

        res.status(200).json({
            success: true,
            teams
        });

    } catch (error) {
        next(error);
    }
};

// Get team by ID
const getTeamById = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.id)
            .populate("projectId", "projectName");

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

// Update team
const updateTeam = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        const allowedFields = [
            "teamName",
            "description",
            "teamLeader",
            "teamLeaderEmail",
            "members"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        // Handle project assignment only when projectId is supplied
        if (req.body.projectId !== undefined) {
            const newProjectId = req.body.projectId || null;

            let newProject = null;

            if (newProjectId) {
                if (!mongoose.Types.ObjectId.isValid(newProjectId)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid project ID"
                    });
                }

                newProject = await Project.findById(newProjectId);

                if (!newProject) {
                    return res.status(404).json({
                        success: false,
                        message: "Project not found"
                    });
                }

                if (
                    newProject.teamId &&
                    newProject.teamId.toString() !== team._id.toString()
                ) {
                    return res.status(400).json({
                        success: false,
                        message: "This project already has another team assigned"
                    });
                }
            }

            // Remove old project relationship
            if (
                team.projectId &&
                team.projectId.toString() !== String(newProjectId)
            ) {
                await Project.findOneAndUpdate(
                    {
                        _id: team.projectId,
                        teamId: team._id
                    },
                    {
                        $set: { teamId: null }
                    }
                );
            }

            updates.projectId = newProjectId;
            updates.projectName = newProject
                ? newProject.projectName
                : "";

            // Add new project relationship
            if (newProject) {
                newProject.teamId = team._id;
                await newProject.save();
            }
        }

        const updatedTeam = await Team.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        ).populate("projectId", "projectName");

        res.status(200).json({
            success: true,
            message: "Team updated successfully",
            team: updatedTeam
        });

    } catch (error) {
        next(error);
    }
};

// Delete team
const deleteTeam = async (req, res, next) => {
    try {
        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found"
            });
        }

        // Remove team reference from its project
        if (team.projectId) {
            await Project.findOneAndUpdate(
                {
                    _id: team.projectId,
                    teamId: team._id
                },
                {
                    $set: { teamId: null }
                }
            );
        }

        await Team.findByIdAndDelete(req.params.id);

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