const express = require('express');
const authProtector = require('../protectors/authProtector');

const {
  registerUser,
  loginUser,
  getCurrentUser,
} = require('../controllers/userController');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', authProtector, getCurrentUser);

module.exports = router