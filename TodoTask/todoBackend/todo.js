
const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Temporary array to store tasks
let tasks = [];

// POST: Create a new task
app.post("/tasks", (req, res) => {
  const { taskName } = req.body;

  // Validate task
  if (!taskName || taskName.trim() === "") {
    return res.status(400).json({
      message: "Task name is required"
    });
  }

  const newTask = {
    id: Date.now(),
    taskName: taskName.trim()
  };

  tasks.push(newTask);

  res.status(201).json({
    message: "Task added successfully",
    task: newTask
  });
});

// GET: Fetch all tasks
app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

// PUT: Update existing task
app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { taskName } = req.body;

  // Validate task
  if (!taskName || taskName.trim() === "") {
    return res.status(400).json({
      message: "Task name is required"
    });
  }

  // Find task using ID
  const taskIndex = tasks.findIndex((task) => {
    return task.id === Number(id);
  });

  // Check if task exists
  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  // Update task
  tasks[taskIndex].taskName = taskName.trim();

  res.status(200).json({
    message: "Task updated successfully",
    task: tasks[taskIndex]
  });
});

// DELETE: Delete existing task
app.delete("/tasks/:id", (req, res) => {
  const { id } = req.params;

  // Find task using ID
  const taskIndex = tasks.findIndex((task) => {
    return task.id === Number(id);
  });

  if (taskIndex === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  // Remove task
  const deletedTask = tasks.splice(taskIndex, 1);

  res.status(200).json({
    message: "Task deleted successfully",
    task: deletedTask[0]
  });
});

// Start server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
