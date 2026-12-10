
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authmiddleware");

const {
    createTask,
    getTasks,
    updateTask,
    deleteTask
} = require("../controller/taskController");
router.use(authMiddleware);

router.post("/", createTask);

router.get("/", getTasks);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);

module.exports = router;