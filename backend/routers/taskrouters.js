const express = require('express');
const authProtector = require('../protectors/authProtector');


const {
  getAllTasks,
  createTask,
  updateTask,
  getTaskById,
  deleteTask
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', authProtector, getAllTasks);
router.post('/', authProtector, createTask);
router.put('/:id', authProtector, updateTask);
router.get('/:id', authProtector, getTaskById);
router.delete('/:id', authProtector, deleteTask);

module.exports = router;