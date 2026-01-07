import express from 'express';
const router = express.Router();
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from '../controllers/usersController.js';

// Fetch user list
router.route('/').get(getUsers);

// Create a new user
router.route('/').post(createUser);

// Update user information
router.route('/:id').put(updateUser);

// Delete a user
router.route('/:id').delete(deleteUser);





export default router;
