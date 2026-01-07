import express from 'express';
const router = express.Router();
import {
  getContact,
  createContact,
  updateContact,
  deleteContact
} from '../controllers/contactsController.js';

// Fetch user list
router.route('/').get(getContact);

// Create a new contact
router.route('/').post(createContact);

// Update Contact information
router.route('/:id').put(updateContact);

// Delete a user
router.route('/:id').delete(deleteContact);

export default router;
