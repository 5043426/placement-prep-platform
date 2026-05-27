# Frontend Configuration

export const config = {
  // App Info
  app: {
    name: 'PrepHub',
    version: '1.0.0',
    description: 'Premium Placement Preparation Platform',
  },

  // API Configuration
  api: {
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
    timeout: 10000,
  },

  // Theme Configuration
  theme: {
    colors: {
      primary: '#8b5cf6',
      secondary: '#06b6d4',
      dark: '#0f172a',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
    },
  },

  // Feature Flags
  features: {
    analytics: import.meta.env.VITE_ENABLE_ANALYTICS === 'true',
    notifications: import.meta.env.VITE_ENABLE_NOTIFICATIONS === 'true',
  },

  // Categories for Aptitude
  categories: [
    { id: 'quantitative', label: 'Quantitative', icon: 'calculator' },
    { id: 'logical', label: 'Logical Reasoning', icon: 'brain' },
    { id: 'verbal', label: 'Verbal', icon: 'book' },
  ],

  // Difficulty Levels
  difficulties: [
    { id: 'easy', label: 'Easy', color: 'green' },
    { id: 'medium', label: 'Medium', color: 'yellow' },
    { id: 'hard', label: 'Hard', color: 'red' },
  ],

  // Pagination
  pagination: {
    itemsPerPage: 10,
    maxPages: 10,
  },

  // Cache Duration (in minutes)
  cache: {
    user: 30,
    questions: 60,
    challenges: 60,
  },
};

export default config;
