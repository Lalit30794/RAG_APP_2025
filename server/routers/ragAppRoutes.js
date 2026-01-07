import express from 'express';
import { handleRAGApp } from '../controllers/ragController.js';

const router = express.Router();

router.route('/').post(handleRAGApp);

export default router;