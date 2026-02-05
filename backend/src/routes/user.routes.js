const express = require('express');
const router = express.Router();
const { createUser, getAllUsers } = require('../controllers/user.controller');

// POST /users - Create a new user
router.post('/users', createUser);

// GET /users - Get all users
router.get('/users', getAllUsers);

module.exports = router;
