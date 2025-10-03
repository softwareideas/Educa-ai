import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Ask Mode APIs
export const askQuestion = async (question, mode = 'general') => {
  const response = await api.post('/ask', { question, mode });
  return response.data;
};

export const getHealthStatus = async () => {
  const response = await api.get('/health');
  return response.data;
};

// Advanced Mode - Clinical Case
export const generateClinicalCase = async (topic, difficulty = 'intermediate') => {
  const response = await api.post('/clinical-case', { topic, difficulty });
  return response.data;
};

// Advanced Mode - NEET Quiz
export const generateQuiz = async (topic, difficulty = 'intermediate', numQuestions = 5) => {
  const response = await api.post('/quiz', {
    topic,
    difficulty,
    num_questions: numQuestions,
  });
  return response.data;
};

// Advanced Mode - Study Plan
export const generateStudyPlan = async (topic, timeAvailable, currentLevel = 'intermediate') => {
  const response = await api.post('/study-plan', {
    topic,
    time_available: timeAvailable,
    current_level: currentLevel,
  });
  return response.data;
};

// Teaching Modes
export const teach = async (question, mode = 'explain', difficulty = 'intermediate', agent = null) => {
  const response = await api.post('/teach', {
    question,
    mode,
    difficulty,
    agent,
  });
  return response.data;
};

// Mnemonic Generation
export const generateMnemonic = async (topic) => {
  const response = await api.post('/mnemonic', { topic });
  return response.data;
};

// Differential Diagnosis
export const getDifferentialDiagnosis = async (presentation) => {
  const response = await api.post('/differential', { presentation });
  return response.data;
};

// Analogy Explanation
export const getAnalogy = async (topic) => {
  const response = await api.post('/analogy', { topic });
  return response.data;
};

// Get Teaching Modes
export const getTeachingModes = async () => {
  const response = await api.get('/teach/modes');
  return response.data;
};

// Learning Recommendation
export const getLearningRecommendation = async (topic, currentLevel, learningStyle = null) => {
  const response = await api.post('/learning-recommendation', {
    topic,
    current_level: currentLevel,
    learning_style: learningStyle,
  });
  return response.data;
};

export default api;
