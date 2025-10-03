import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Sparkles, Calendar, Clock, Target, BookOpen, CheckCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { generateStudyPlan } from '../../services/api';
import { useTheme } from '../../context/ThemeContext';

const StudyPlan = () => {
  const [topic, setTopic] = useState('');
  const [timeAvailable, setTimeAvailable] = useState('');
  const [currentLevel, setCurrentLevel] = useState('intermediate');
  const [loading, setLoading] = useState(false);
  const [planData, setPlanData] = useState(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const popularTopics = [
    'Cardiovascular System',
    'Nervous System',
    'Biochemistry Basics',
    'Cell Biology',
    'Genetics',
    'Human Anatomy',
  ];

  const timePresets = ['1 week', '2 weeks', '1 month', '2 months', '3 months'];

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim() || !timeAvailable.trim() || loading) return;

    setLoading(true);
    try {
      const response = await generateStudyPlan(topic, timeAvailable, currentLevel);
      setPlanData(response);
    } catch (error) {
      console.error('Error generating study plan:', error);
      alert('Failed to generate study plan. Please ensure the backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`h-full flex flex-col overflow-hidden  ${isDark ?'bg-gray-900': 'bg-white'}`}>
      <div className="flex-1 overflow-y-auto p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Personalized Study Plan</h2>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Get a customized learning roadmap tailored to your goals</p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleGenerate} className="mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                <BookOpen className="w-4 h-4 inline mr-1" />
                Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Cardiovascular System"
                className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'} rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                <Clock className="w-4 h-4 inline mr-1" />
                Time Available
              </label>
              <input
                type="text"
                value={timeAvailable}
                onChange={(e) => setTimeAvailable(e.target.value)}
                placeholder="e.g., 2 weeks"
                className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100 placeholder-gray-400' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-500'} rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all`}
              />
            </div>
            <div>
              <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                <Target className="w-4 h-4 inline mr-1" />
                Current Level
              </label>
              <select
                value={currentLevel}
                onChange={(e) => setCurrentLevel(e.target.value)}
                className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-100' : 'border-gray-300 bg-white text-gray-900'} rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all`}
              >
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          {/* Time Presets */}
          <div>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Quick time selection:</p>
            <div className="flex flex-wrap gap-2">
              {timePresets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setTimeAvailable(preset)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                    timeAvailable === preset
                      ? 'bg-green-500 text-white'
                      : isDark ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!topic.trim() || !timeAvailable.trim() || loading}
            className="w-full md:w-auto px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-medium rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Creating Your Plan...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Generate Study Plan</span>
              </>
            )}
          </button>
        </form>

        {/* Popular Topics */}
        {!planData && (
          <div className="mb-6">
            <p className={`text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-3`}>Popular Topics:</p>
            <div className="flex flex-wrap gap-2">
              {popularTopics.map((t) => (
                <button
                  key={t}
                  onClick={() => setTopic(t)}
                  className={`px-4 py-2 ${isDark ? 'bg-green-900/30 text-green-300 hover:bg-green-900/50' : 'bg-green-50 text-green-700 hover:bg-green-100'} rounded-lg transition-colors text-sm font-medium`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Study Plan Display */}
        {planData && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Overview Card */}
            <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <Calendar className="w-8 h-8" />
                <div>
                  <h3 className="text-2xl font-bold">{topic}</h3>
                  <p className="text-green-100">
                    {timeAvailable} • {currentLevel} level
                  </p>
                </div>
              </div>
            </div>

            {/* Display the content from the API response */}
            {planData.content && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-xl p-6 shadow-sm`}
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-green-500 rounded-lg">
                    <BookOpen className="w-5 h-5 text-white" />
                  </div>
                  <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    Your Personalized Study Plan
                  </h3>
                </div>
                <div className={`markdown-content ${isDark ? 'text-gray-200' : 'text-gray-700'} prose prose-sm max-w-none`}>
                  <ReactMarkdown>{planData.content}</ReactMarkdown>
                </div>
              </motion.div>
            )}

            {/* Generate Another Button */}
            <button
              onClick={() => setPlanData(null)}
              className={`w-full py-3 border-2 border-green-500 ${isDark ? 'text-green-400 hover:bg-green-900/30' : 'text-green-600 hover:bg-green-50'} font-medium rounded-xl transition-all`}
            >
              Create Another Plan
            </button>
          </motion.div>
        )}

        {/* Empty State */}
        {!planData && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className={`w-20 h-20 ${isDark ? 'bg-green-900/30' : 'bg-green-100'} rounded-full flex items-center justify-center mx-auto mb-4`}>
              <Calendar className={`w-10 h-10 ${isDark ? 'text-green-400' : 'text-green-500'}`} />
            </div>
            <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>
              Ready to Plan Your Learning Journey?
            </h3>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
              Enter your topic and timeline to get a personalized study plan
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default StudyPlan;
