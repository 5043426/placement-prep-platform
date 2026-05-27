import express from 'express';
import { getLeaderboard, getUserRank } from '../controllers/leaderboardController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getLeaderboard);

// Protected routes
router.get('/rank', authenticateToken, getUserRank);

export default router;
