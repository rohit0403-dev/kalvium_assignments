const express = require('express');
const router = express.Router();
const {
  registerUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/userController');

// POST   /api/users/register  - Register new user
router.post('/register', registerUser);

// GET    /api/users           - Get all users
router.get('/', getAllUsers);

// GET    /api/users/:id       - Get user by ID
router.get('/:id', getUserById);

// PUT    /api/users/:id       - Update user
router.put('/:id', updateUser);

// DELETE /api/users/:id       - Delete user
router.delete('/:id', deleteUser);

module.exports = router;
