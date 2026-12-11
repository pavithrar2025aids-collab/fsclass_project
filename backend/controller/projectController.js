
const Project = require("../models/project");
const Team = require("../models/team");
const mongoose = require("mongoose");

// Check whether the selected team exists
const validateTeam = async (teamId, res) => {
    if (!teamId) {
        return true;
    }

    if (!mongoose.Types.ObjectId.isValid(teamId)) {
        res.status(400).json({
            success: false,
            message: "Invalid team ID"
        });
        return false;
    }

    const team = await Team.findById(teamId);

    if (!team) {
        res.status(404).json({
            success: false,
            message: "Selected team not found"
        });
        return false;
    }

    return true;
};

// Create project
const createProject = async (req, res) => {
    try {
        const {
            projectName,
            description,
            status,
            startDate,
            dueDate,
            teamId
        } = req.body;

        if (!projectName || !projectName.trim()) {
            return res.status(400).json({
                success: false,
                message: "Project name is required"
            });
        }

        const isValidTeam = await validateTeam(teamId, res);

        if (!isValidTeam) return;

        const project = await Project.create({
            projectName,
            description,
            status,
            startDate: startDate || null,
            dueDate: dueDate || null,
            userId: req.user.id,
            teamId: teamId || null
        });

        await project.populate("teamId");

        res.status(201).json({
            success: true,
            message: "Project created successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get all projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find({
            userId: req.user.id
        })
            .populate("teamId")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get project by ID
const getProjectById = async (req, res) => {
    try {
        const project = await Project.findOne({
            _id: req.params.id,
            userId: req.user.id
        }).populate("teamId");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update project
const updateProject = async (req, res) => {
    try {
        const allowedFields = [
            "projectName",
            "description",
            "status",
            "startDate",
            "dueDate",
            "teamId"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        // Validate team only when teamId is being updated
        if (updates.teamId !== undefined) {
            const isValidTeam = await validateTeam(
                updates.teamId,
                res
            );

            if (!isValidTeam) return;

            // Empty teamId means remove the assigned team
            updates.teamId = updates.teamId || null;
        }

        const project = await Project.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user.id
            },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        ).populate("teamId");

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Delete project
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createProject,
    getProjects,
    getProjectById,
    updateProject,
    deleteProject
};
