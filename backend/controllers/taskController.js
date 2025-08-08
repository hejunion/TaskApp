const asyncHandler = require('express-async-handler');
const Tasks = require('../models/taskModel');

// Get all tasks
const getAllTasks = asyncHandler(async (req, res) => {

  const tasks = await Tasks.find({});
  res.status(200).json(tasks);
});

// Create a new task
const createTask = asyncHandler(async (req, res, next) => {
  if (!req.body) {
    // Create an error and pass it to next()
    const err = new Error('Task  is required');
    res.status(400); // Set status code
    return next(err);
  }

  const newTask = { ...req.body, user: req.user._id };
  console.log('Creating task:', newTask);
  const createdTask = await Tasks.create( newTask);
  // Here you would typically save the new task to your database
  res.status(201).json( createdTask );
});

// Update a task
const updateTask = asyncHandler(async (req, res, next) => {
  const taskId = req.params.id;
  const updateRequestTask = req.body;

  const foundTask = await Tasks.findById(taskId);
  if (!foundTask) {
    const err = new Error(`Task with ID ${taskId} not found`);
    res.status(404); // Set status code
    return next(err);
  }

  const updateTaskObj = {
    title: updateRequestTask.title || foundTask.title,
    description: updateRequestTask.description || foundTask.description,
    completed: typeof updateRequestTask.completed === 'boolean' ? updateRequestTask.completed : foundTask.completed,
  };

  const updatedTask = await Tasks.findByIdAndUpdate(taskId, updateTaskObj, { new: true });
  if (!updatedTask) {
    const err = new Error(`Task with ID ${taskId} could not be updated`);
    res.status(500); // Set status code
    return next(err);
  }
  res.status(200).json( updatedTask);
} );

// Get a single task
const getTaskById = asyncHandler(async (req, res) => {
  const taskId = req.params.id;
  const foundTask = await Tasks.findById(taskId);
  if (!foundTask) {
    const err = new Error(`Task with ID ${taskId} not found`);
    res.status(404); // Set status code
    return next(err);
  }
  // Here you would typically fetch the task from your database
  res.status(200).json( foundTask);
});

// Delete a task
const deleteTask = asyncHandler(async (req, res) => {
  const taskId = req.params.id;
  const foundTask = await Tasks.findById(taskId);
  if (!foundTask) {
    const err = new Error(`Task with ID ${taskId} not found`);
    res.status(404); // Set status code
    return next(err);
  }
  await Tasks.findByIdAndDelete(taskId);
  // Here you would typically delete the task from your database
  res.status(200).json({ id: taskId});
});

module.exports = {
  getAllTasks,
  createTask,
  updateTask,
  getTaskById,
  deleteTask,
};

