const User = require('../models/user.model');

// Create a new user
const createUser = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    const user = new User({
      name,
      email,
      role
    });

    await user.save();

    res.status(201).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = {
  createUser,
  getAllUsers
};
