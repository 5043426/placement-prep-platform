import { readJSON, writeJSON, generateId } from '../utils/fileStorage.js';

// Mock interview responses
const mockInterviewResponses = {
  'Tell me about yourself': 'I\'m a passionate developer with strong problem-solving skills and a keen interest in competitive programming. I enjoy working on challenging projects and continuously learning new technologies.',
  'What are your strengths': 'I have a strong foundation in data structures and algorithms, excellent debugging skills, and the ability to work well in teams. I\'m also quick to learn new technologies.',
  'What are your weaknesses': 'I sometimes tend to over-engineer solutions. However, I\'ve been working on simplifying my approach and focusing on maintainability.',
  'Why do you want to work here': 'Your company\'s focus on innovation and the impact of your products really attracts me. I believe this role would be a great opportunity to contribute and grow.',
  'Tell me about a project you\'re proud of': 'I developed a machine learning project that improved prediction accuracy by 25%. It was challenging but taught me a lot about data preprocessing and model optimization.',
};

// Get predefined interview questions
export const getInterviewQuestions = async (req, res) => {
  try {
    const questions = Object.keys(mockInterviewResponses);
    res.json({ questions });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch questions', error: error.message });
  }
};

// Get AI-like response for a question
export const getInterviewResponse = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ message: 'Question is required' });
    }

    // Find matching question or provide generic response
    const response = mockInterviewResponses[question] || 
      'That\'s a great question. Let me think... Could you provide more context about what you\'re looking for?';

    res.json({ response, question });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get response', error: error.message });
  }
};

// Get interview experiences
export const getInterviewExperiences = async (req, res) => {
  try {
    const { company, sort } = req.query;
    const data = await readJSON('interviews.json') || { interviews: [] };

    let interviews = data.interviews;

    if (company) {
      interviews = interviews.filter(i => i.company.toLowerCase().includes(company.toLowerCase()));
    }

    if (sort === 'helpful') {
      interviews.sort((a, b) => b.helpful - a.helpful);
    } else if (sort === 'latest') {
      interviews.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json({ interviews });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch interviews', error: error.message });
  }
};

// Add interview experience
export const addInterviewExperience = async (req, res) => {
  try {
    const { company, position, experience, difficulty, rating } = req.body;

    if (!company || !position || !experience) {
      return res.status(400).json({ message: 'Company, position, and experience are required' });
    }

    const data = await readJSON('interviews.json') || { interviews: [] };

    const newInterview = {
      id: generateId(),
      company,
      position,
      author: req.userId,
      experience,
      difficulty: difficulty || 'Medium',
      rating: rating || 4.0,
      createdAt: new Date().toISOString().split('T')[0],
      helpful: 0,
    };

    data.interviews.push(newInterview);
    await writeJSON('interviews.json', data);

    res.status(201).json({
      message: 'Interview experience added successfully',
      interview: newInterview,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to add interview', error: error.message });
  }
};
