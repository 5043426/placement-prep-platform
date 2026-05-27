import { readJSON, writeJSON, generateId } from '../utils/fileStorage.js';

// Get all challenges
export const getChallenges = async (req, res) => {
  try {
    const { difficulty, company } = req.query;
    const data = await readJSON('challenges.json') || { challenges: [] };

    let challenges = data.challenges;

    if (difficulty) {
      challenges = challenges.filter(c => c.difficulty === difficulty);
    }

    if (company) {
      challenges = challenges.filter(c => c.companies.includes(company));
    }

    res.json({ challenges });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch challenges', error: error.message });
  }
};

// Get single challenge
export const getChallenge = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await readJSON('challenges.json') || { challenges: [] };
    const challenge = data.challenges.find(c => c.id === id);

    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    res.json({ challenge });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch challenge', error: error.message });
  }
};

// Submit challenge solution
export const submitChallengeSolution = async (req, res) => {
  try {
    const { challengeId, code, language } = req.body;

    if (!challengeId || !code) {
      return res.status(400).json({ message: 'Challenge ID and code are required' });
    }

    const data = await readJSON('challenges.json') || { challenges: [] };
    const challenge = data.challenges.find(c => c.id === challengeId);

    if (!challenge) {
      return res.status(404).json({ message: 'Challenge not found' });
    }

    // Simulate testing (in real app, would actually test the code)
    const score = Math.random() > 0.3 ? 100 : Math.floor(Math.random() * 100);
    const passed = score === 100;

    // Save progress
    const progressData = await readJSON('progress.json') || { progress: [] };
    progressData.progress.push({
      id: generateId(),
      userId: req.userId,
      challengeId,
      status: passed ? 'completed' : 'attempted',
      code,
      language,
      score,
      submittedAt: new Date().toISOString(),
    });
    await writeJSON('progress.json', progressData);

    // Update user points if passed
    if (passed) {
      const userData = await readJSON('users.json') || { users: [] };
      const user = userData.users.find(u => u.id === req.userId);
      if (user) {
        const difficulty = challenge.difficulty === 'easy' ? 50 : challenge.difficulty === 'medium' ? 100 : 200;
        user.points += difficulty;
        await writeJSON('users.json', userData);
      }
    }

    res.json({
      message: passed ? 'All tests passed!' : 'Some tests failed',
      score,
      passed,
      challengeId,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit solution', error: error.message });
  }
};

// Get user challenge progress
export const getUserChallengeProgress = async (req, res) => {
  try {
    const progressData = await readJSON('progress.json') || { progress: [] };
    const userChallenges = progressData.progress.filter(
      p => p.userId === req.userId && p.challengeId
    );

    const stats = {
      totalAttempted: userChallenges.length,
      completed: userChallenges.filter(c => c.status === 'completed').length,
    };

    res.json({ challenges: userChallenges, stats });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch challenge progress', error: error.message });
  }
};
