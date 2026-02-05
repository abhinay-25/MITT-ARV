const express = require('express');
const router = express.Router();
const { createTask, getAllTasks, updateTask, deleteTask, moveTaskStage } = require('../controllers/task.controller');

// POST /tasks - Create a new task
router.post('/tasks', createTask);

// GET /tasks - Get all tasks
router.get('/tasks', getAllTasks);

// PUT /tasks/:id - Update a task
router.put('/tasks/:id', updateTask);

// DELETE /tasks/:id - Delete a task
router.delete('/tasks/:id', deleteTask);

// PATCH /tasks/:id/move-stage - Move task to a different stage
router.patch('/tasks/:id/move-stage', moveTaskStage);

module.exports = router;
