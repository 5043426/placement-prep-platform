import { readJSON } from '../utils/fileStorage.js';

// Get leaderboard
export const getLeaderboard = async (req, res) => {
  try {
    const { limit = 50 } = req.query;
    const data = await readJSON('leaderboard.json') || { leaderboard: [] };

    const leaderboard = data.leaderboard
      .sort((a, b) => b.points - a.points)
      .slice(0, parseInt(limit));

    res.json({ leaderboard });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch leaderboard', error: error.message });
  }
};

// Get user rank
export const getUserRank = async (req, res) => {
  try {
    const data = await readJSON('leaderboard.json') || { leaderboard: [] };
    const userData = await readJSON('users.json') || { users: [] };

    const user = userData.users.find(u => u.id === req.userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const sorted = data.leaderboard.sort((a, b) => b.points - a.points);
    const rank = sorted.findIndex(l => l.userId === req.userId) + 1;

    res.json({
      userId: req.userId,
      name: user.name,
      points: user.points,
      streak: user.streak,
      rank: rank || 'Unranked',
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch rank', error: error.message });
  }
};
