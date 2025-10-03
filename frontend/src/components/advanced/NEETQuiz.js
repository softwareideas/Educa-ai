import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Sparkles, CheckCircle2, XCircle, Award, RotateCcw } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateQuiz } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

const NEETQuiz = () => {
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('intermediate');
  const [numQuestions, setNumQuestions] = useState(5);
  const [loading, setLoading] = useState(false);
  const [quizData, setQuizData] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const popularTopics = [
    'Cardiac Cycle',
    'Cell Division',
    'Genetics',
    'Photosynthesis',
    'Human Digestive System',
    'Nervous System',
  ];

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim() || loading) return;

    setLoading(true);
    setShowResults(false);
    setSelectedAnswers({});
    setCurrentQuestion(0);

    try {
      const response = await generateQuiz(topic, difficulty, numQuestions);
      // API returns content as markdown string, not structured questions array
      setQuizData(response);
    } catch (error) {
      console.error('Error generating quiz:', error);
      alert('Failed to generate quiz. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  // API returns quiz content as markdown, so we display it directly

  return (
    <div className={`h-full flex flex-col overflow-hidden ${isDark ?'bg-gray-900': 'bg-white'}`}>
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>NEET Quiz Generator</h2>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Test your knowledge with exam-style questions</p>
        </div>

        {/* Input Form */}
        {!quizData && (
          <>
            <form onSubmit={handleGenerate} className="mb-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="md:col-span-2">
                  <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Topic
                  </label>
                  <input
                    type="text"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="e.g., Cardiac Cycle"
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'} rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Difficulty
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100' : 'border-gray-300 bg-white text-gray-900'} rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all`}
                  >
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Questions
                  </label>
                  <select
                    value={numQuestions}
                    onChange={(e) => setNumQuestions(Number(e.target.value))}
                    className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100' : 'border-gray-300 bg-white text-gray-900'} rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all`}
                  >
                    <option value={5}>5</option>
                    <option value={10}>10</option>
                    <option value={15}>15</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={!topic.trim() || loading}
                className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-medium rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Generating Quiz...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Quiz</span>
                  </>
                )}
              </button>
            </form>

            {/* Popular Topics */}
            <div className="mb-6">
              <p className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-3`}>Popular Topics:</p>
              <div className="flex flex-wrap gap-2">
                {popularTopics.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTopic(t)}
                    className={`px-4 py-2 ${isDark ? 'bg-primary-900/30 text-primary-300 hover:bg-primary-900/50' : 'bg-primary-50 text-primary-700 hover:bg-primary-100'} rounded-lg transition-colors text-sm font-medium`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Quiz Display */}
        {quizData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Display the content from the API response */}
            {quizData.content && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary-500 rounded-lg">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    NEET Quiz Questions
                  </h3>
                </div>
                <div className={`markdown-content ${isDark ? 'text-gray-200' : 'text-gray-700'} prose prose-sm max-w-none`}>
                  <ReactMarkdown>{quizData.content}</ReactMarkdown>
                </div>
              </motion.div>
            )}

            {/* Generate Another Button */}
            <button
              onClick={() => {
                setQuizData(null);
                setSelectedAnswers({});
                setShowResults(false);
                setCurrentQuestion(0);
              }}
              className={`w-full py-3 border-2 border-primary-500 ${isDark ? 'text-primary-400 hover:bg-primary-900/30' : 'text-primary-600 hover:bg-primary-50'} font-medium rounded-xl transition-all flex items-center justify-center space-x-2`}
            >
              <RotateCcw className="w-5 h-5" />
              <span>Generate Another Quiz</span>
            </button>
          </motion.div>
        )}

        {/* Empty State */}
        {!quizData && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className={`w-20 h-20 ${isDark ? 'bg-primary-900/30' : 'bg-primary-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <Sparkles className={`w-10 h-10 ${isDark ? 'text-primary-400' : 'text-primary-500'}`} />
            </div>
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
              Ready to Test Your Knowledge?
            </h3>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              Enter a topic above to generate NEET-style questions
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default NEETQuiz;
