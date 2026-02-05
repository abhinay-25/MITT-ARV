const Task = require('../models/task.model');

// Create a new task
const createTask = async (req, res) => {
  try {
    const { title, description, assignedTo, currentStage = 'Backlog' } = req.body;

    const task = new Task({
      title,
      description,
      assignedTo,
      currentStage,
      history: []
    });

    await task.save();

    res.status(201).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('assignedTo', 'name email');

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update a task
const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, assignedTo, currentStage } = req.body;

    const task = await Task.findByIdAndUpdate(
      id,
      { title, description, assignedTo, currentStage },
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Delete a task
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;

    const task = await Task.findByIdAndDelete(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Move task to a different stage
const moveTaskStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { toStage, changedBy, comment } = req.body;

    const task = await Task.findById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const fromStage = task.currentStage;

    if (fromStage === toStage) {
      return res.status(400).json({
        success: false,
        message: 'Task is already in the specified stage'
      });
    }

    // Update current stage
    task.currentStage = toStage;

    // Append to history (immutable)
    task.history.push({
      fromStage,
      toStage,
      changedBy,
      timestamp: new Date(),
      comment
    });

    await task.save();

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  updateTask,
  deleteTask,
  moveTaskStage
};
