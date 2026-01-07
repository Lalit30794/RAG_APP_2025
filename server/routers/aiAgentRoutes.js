import express from "express";
import { invokeLLM } from "../controllers/llmController.js";
const router = express.Router();


router.route('/').post(invokeLLM);

export default router;