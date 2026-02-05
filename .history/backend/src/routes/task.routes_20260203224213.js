const express = require('express');
const router = express.Router();
const { createTask, getAllTasks, updateTask, deleteTask } = require('../controllers/task.controller');

// POST /tasks - Create a new task
router.post('/tasks', createTask);

// GET /tasks - Get all tasks
router.get('/tasks', getAllTasks);

// PUT /tasks/:id - Update a task
router.put('/tasks/:id', updateTask);

// DELETE /tasks/:id - Delete a task
router.delete('/tasks/:id', deleteTask);

module.exports = router;
