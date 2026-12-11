
const mongoose = require("mongoose");
const Task = require("../models/task");
const Project = require("../models/project");

// Helper: get Project and its Team details
const populateTask = (query) => {
    return query.populate({
        path: "projectId",
        select: "projectName teamId",
        populate: {
            path: "teamId",
            select: "teamName teamLeader"
        }
    });
};

// 1. CREATE TASK
const createTask = async (req, res) => {
    try {
        const {
            title,
            description,
            category,
            priority,
            dueDate,
            projectId
        } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            });
        }

        let selectedProjectId = null;

        if (projectId) {
            if (!mongoose.Types.ObjectId.isValid(projectId)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid project ID"
                });
            }

            const project = await Project.findOne({
                _id: projectId,
                userId: req.user.id
            });

            if (!project) {
                return res.status(404).json({
                    success: false,
                    message: "Project not found or access denied"
                });
            }

            selectedProjectId = project._id;
        }

        const task = await Task.create({
            title,
            description,
            category,
            priority,
            dueDate: dueDate || null,
            projectId: selectedProjectId,
            userId: req.user.id
        });

        const populatedTask = await populateTask(
            Task.findById(task._id)
        );

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: populatedTask
        });

    } 
    catch (error) {
    console.error("CREATE TASK ERROR:", error);

    return res.status(500).json({
        success: false,
        message: error.message || "Task creation failed"
    });
}
}
// 2. GET ALL TASKS OF LOGGED-IN USER
const getTasks = async (req, res) => {
    try {
        const tasks = await populateTask(
            Task.find({
                userId: req.user.id
            }).sort({ createdAt: -1 })
        );

        return res.status(200).json({
            success: true,
            count: tasks.length,
            tasks
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. UPDATE TASK
const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "category",
            "priority",
            "status",
            "dueDate"
        ];

        const updates = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updates[field] = req.body[field];
            }
        });

        // Update Project assignment when projectId is supplied
        if (req.body.projectId !== undefined) {
            const projectId = req.body.projectId;

            if (!projectId) {
                updates.projectId = null;
            } else {
                if (!mongoose.Types.ObjectId.isValid(projectId)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid project ID"
                    });
                }

                const project = await Project.findOne({
                    _id: projectId,
                    userId: req.user.id
                });

                if (!project) {
                    return res.status(404).json({
                        success: false,
                        message: "Project not found or access denied"
                    });
                }

                updates.projectId = project._id;
            }
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                success: false,
                message: "No valid fields provided for update"
            });
        }

        const task = await populateTask(
            Task.findOneAndUpdate(
                {
                    _id: req.params.id,
                    userId: req.user.id
                },
                { $set: updates },
                {
                    new: true,
                    runValidators: true
                }
            )
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found or access denied"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. DELETE TASK
const deleteTask = async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            userId: req.user.id
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found or access denied"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createTask,
    getTasks,
    updateTask,
    deleteTask
};
