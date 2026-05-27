import { readJSON, writeJSON, generateId } from '../utils/fileStorage.js';

// Get all questions (with optional category filter)
export const getQuestions = async (req, res) => {
  try {
    const { category } = req.query;
    const data = await readJSON('questions.json') || { questions: [] };

    let questions = data.questions;

    if (category) {
      questions = questions.filter(q => q.category === category);
    }

    res.json({ questions });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch questions', error: error.message });
  }
};

// Get single question
export const getQuestion = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await readJSON('questions.json') || { questions: [] };
    const question = data.questions.find(q => q.id === id);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    res.json({ question });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch question', error: error.message });
  }
};

// Submit answer
export const submitAnswer = async (req, res) => {
  try {
    const { questionId, selectedAnswer } = req.body;
    const data = await readJSON('questions.json') || { questions: [] };
    const question = data.questions.find(q => q.id === questionId);

    if (!question) {
      return res.status(404).json({ message: 'Question not found' });
    }

    const isCorrect = selectedAnswer === question.correctAnswer;

    // Save progress
    const progressData = await readJSON('progress.json') || { progress: [] };
    progressData.progress.push({
      id: generateId(),
      userId: req.userId,
      questionId,
      answered: true,
      correct: isCorrect,
      selectedAnswer,
      attemptedAt: new Date().toISOString(),
    });
    await writeJSON('progress.json', progressData);

    // Update user points and streak if correct
    if (isCorrect) {
      const userData = await readJSON('users.json') || { users: [] };
      const user = userData.users.find(u => u.id === req.userId);
      if (user) {
        user.points += 10;
        user.streak += 1;
        await writeJSON('users.json', userData);
      }
    }

    res.json({
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit answer', error: error.message });
  }
};

// Get user progress
export const getUserProgress = async (req, res) => {
  try {
    const data = await readJSON('progress.json') || { progress: [] };
    const userProgress = data.progress.filter(p => p.userId === req.userId);

    const stats = {
      totalAttempts: userProgress.length,
      correctAnswers: userProgress.filter(p => p.correct).length,
      accuracy: userProgress.length > 0 
        ? ((userProgress.filter(p => p.correct).length / userProgress.length) * 100).toFixed(1)
        : 0,
    };

    res.json({ progress: userProgress, stats });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch progress', error: error.message });
  }
};
