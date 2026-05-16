import { buildContext } from '../services/contextBuilder.js';
import { askGemini } from '../services/geminiService.js';
import db from '../db/database.js';
import { v4 as uuidv4 } from 'uuid';

export const sendMessage = async (req, res, next) => {
  try {
    let { message, sessionId } = req.body;

    if (!sessionId) {
      sessionId = uuidv4();
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 1000) {
      return res.status(400).json({ error: 'Message must be a non-empty string under 1000 characters.' });
    }

    message = message.trim();

    const chatHistory = db.prepare(`
      SELECT role, message
      FROM chat_logs
      WHERE session_id = ?
      ORDER BY created_at ASC
      LIMIT 6
    `).all(sessionId);

    const context = buildContext(message);
    const reply = await askGemini(message, context, chatHistory);
    db.prepare(`
      INSERT INTO chat_logs (session_id, role, message)
      VALUES (?, ?, ?)
    `).run(sessionId, 'user', message);

    db.prepare(`
      INSERT INTO chat_logs (session_id, role, message)
      VALUES (?, ?, ?)
    `).run(sessionId, 'assistant', reply);

    res.json({
      reply,
      sessionId,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    next(error);
  }
};

export const getChatHistory = async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    const history = db.prepare(`
      SELECT role, message, created_at
      FROM chat_logs
      WHERE session_id = ?
      ORDER BY created_at ASC
    `).all(sessionId);

    res.json({
      history,
      sessionId
    });
  } catch (error) {
    next(error);
  }
};
