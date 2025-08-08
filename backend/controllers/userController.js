const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv').config();

// Register a new user
const registerUser = asyncHandler(async (req, res, next) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    const err = new Error('All fields are required');
    res.status(400);
    return next(err);
  }

  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const err = new Error('User already exists');
    res.status(409);
    return next(err);
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  // Create new user with correct schema fields
  const user = await User.create({ name, email, password: hashedPassword });
  res.status(201).json({ id: user._id, name: user.name, email: user.email });
});

// Login user
const loginUser = asyncHandler(async (req, res, next) => {
  const { email, password } = req.body;
  if (!email || !password) {
    const err = new Error('Email and password are required');
    res.status(400);
    return next(err);
  }

  const user = await User.findOne({ email });
  if (user && await bcrypt.compare(password, user.password)) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN });
    res.status(200).json( { id: user._id, name: user.name, email: user.email, token }  );
  } else {
    const err = new Error('Invalid credentials');
    res.status(401);
    return next(err);
  }
});

// Get current user
const getCurrentUser = asyncHandler(async (req, res, next) => {
  if (!req.user) {
    const err = new Error('Not authenticated');
    res.status(401);
    return next(err);
  }
  res.status(200).json({ id: req.user._id, name: req.user.name, email: req.user.email });
});

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
};