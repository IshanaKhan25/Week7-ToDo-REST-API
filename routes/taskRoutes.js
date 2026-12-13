
const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Create a new task
router.post("/", async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Task title is required",
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
        });

        res.status(201).json({
            message: "Task created successfully",
            task,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Get all tasks
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find();

        res.status(200).json({
            message: "Tasks fetched successfully",
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Get completed tasks
router.get("/completed", async (req, res) => {
    try {
        const tasks = await Task.find({ isCompleted: true });

        res.status(200).json({
            message: "Completed tasks fetched successfully",
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Get incomplete tasks
router.get("/incomplete", async (req, res) => {
    try {
        const tasks = await Task.find({ isCompleted: false });

        res.status(200).json({
            message: "Incomplete tasks fetched successfully",
            count: tasks.length,
            tasks,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Get a single task by ID
router.get("/:id", async (req, res) => {
    try {
        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        res.status(200).json({
            message: "Task fetched successfully",
            task,
        });
    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID",
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Update a task
router.put("/:id", async (req, res) => {
    try {
        const { title, description, isCompleted, dueDate } = req.body;

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                isCompleted,
                dueDate,
            },
            {
                new: true,
                runValidators: true,
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        res.status(200).json({
            message: "Task updated successfully",
            task,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

// Delete a task
router.delete("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found",
            });
        }

        res.status(200).json({
            message: "Task deleted successfully",
            task,
        });
    } catch (error) {

        console.log("ERROR NAME:", error.name);
        console.log("ERROR MESSAGE:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid task ID",
            });
        }

        res.status(500).json({
            message: "Server error",
            error: error.message,
        });
    }
});

module.exports = router;