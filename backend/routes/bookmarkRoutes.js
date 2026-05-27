import express from 'express';
import {
  saveNote,
  getUserNotes,
  updateNote,
  deleteNote,
  toggleBookmark,
  getUserBookmarks,
} from '../controllers/bookmarkController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Notes routes
router.post('/notes', authenticateToken, saveNote);
router.get('/notes', authenticateToken, getUserNotes);
router.put('/notes/:noteId', authenticateToken, updateNote);
router.delete('/notes/:noteId', authenticateToken, deleteNote);

// Bookmarks routes
router.post('/bookmarks/toggle', authenticateToken, toggleBookmark);
router.get('/bookmarks', authenticateToken, getUserBookmarks);

export default router;
