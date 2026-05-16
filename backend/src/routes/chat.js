import express from 'express';
import { sendMessage, getChatHistory } from '../controllers/chatController.js';

const router = express.Router();

router.post('/', sendMessage);
router.get('/history/:sessionId', getChatHistory);

export default router;
