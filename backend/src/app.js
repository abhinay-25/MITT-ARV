const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const apiKeyAuth = require('./middlewares/apiKey.middleware');
const userRoutes = require('./routes/user.routes');
const taskRoutes = require('./routes/task.routes');

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Health check route (public)
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'SDLC Task Manager API is running'
  });
});

// Apply API key authentication to all API routes
app.use('/api', apiKeyAuth);

// API Routes
app.use('/api', userRoutes);
app.use('/api', taskRoutes);

// Centralized error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'An internal server error occurred'
  });
});

module.exports = app;
