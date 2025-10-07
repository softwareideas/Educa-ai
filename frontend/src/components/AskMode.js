import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Loader2, Sparkles, BookOpen, Heart, Brain, GraduationCap, Library, Copy, ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { askQuestion } from '../services/api';
import { useTheme } from '../context/ThemeContext';

const AskMode = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState('general'); // general, neet, exam
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [feedback, setFeedback] = useState({}); // Track likes/dislikes per message
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Auto-resize textarea
  const adjustTextareaHeight = () => {
    const textarea = inputRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 200) + 'px';
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if(messages?.length > 0){
      scrollToBottom();
    }
  }, [messages]);

  // Clear chat when mode changes
  useEffect(() => {
    setMessages([]);
    setInput('');
  }, [mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: input,
      mode: mode,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    // Reset textarea height
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
    setIsLoading(true);

    try {
      const response = await askQuestion(input, mode);
      
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.response || response.answer,
        agent: response.agent_used || response.agent,
        mode: mode,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: '⚠️ Sorry, I encountered an error. Please make sure the backend server is running and try again.',
        timestamp: new Date(),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickQuestions = [
    { icon: Heart, text: 'Explain the cardiac cycle', color: 'text-red-500' },
    { icon: Brain, text: 'What are the cranial nerves?', color: 'text-purple-500' },
    { icon: BookOpen, text: 'Glycolysis pathway steps', color: 'text-blue-500' },
    { icon: Sparkles, text: 'Types of hypersensitivity', color: 'text-green-500' },
  ];

  const handleQuickQuestion = (question) => {
    setInput(question);
    inputRef.current?.focus();
    // Adjust height after setting quick question
    setTimeout(() => adjustTextareaHeight(), 0);
  };

  // Handle copy to clipboard
  const handleCopy = (content, index) => {
    navigator.clipboard.writeText(content).then(() => {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    });
  };

  // Handle like feedback
  const handleLike = (index) => {
    setFeedback(prev => ({
      ...prev,
      [index]: prev[index] === 'like' ? null : 'like'
    }));
  };

  // Handle dislike feedback
  const handleDislike = (index) => {
    setFeedback(prev => ({
      ...prev,
      [index]: prev[index] === 'dislike' ? null : 'dislike'
    }));
  };

  const modes = [
    { 
      value: 'general', 
      label: 'General', 
      icon: BookOpen, 
      description: 'General medical syllabus',
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
      lightBg: 'bg-blue-50',
      darkBg: 'bg-blue-900/30',
      borderLight: 'border-blue-200',
      borderDark: 'border-blue-800',
      iconColor: 'text-blue-500'
    },
    { 
      value: 'neet', 
      label: 'NEET', 
      icon: GraduationCap, 
      description: 'NCERT + Exam strategies',
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
      lightBg: 'bg-green-50',
      darkBg: 'bg-green-900/30',
      borderLight: 'border-green-200',
      borderDark: 'border-green-800',
      iconColor: 'text-green-500'
    },
    { 
      value: 'exam', 
      label: 'Exam', 
      icon: Library, 
      description: 'Marks & Learning focus',
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
      lightBg: 'bg-purple-50',
      darkBg: 'bg-purple-900/30',
      borderLight: 'border-purple-200',
      borderDark: 'border-purple-800',
      iconColor: 'text-purple-500'
    },
  ];

  const currentMode = modes.find(m => m.value === mode);

  // Get mode-specific gradient for user messages
  const getUserGradient = (msgMode) => {
    const modeConfig = modes.find(m => m.value === msgMode) || currentMode;
    if (modeConfig.value === 'general') return 'bg-gradient-to-r from-blue-500 to-blue-600';
    if (modeConfig.value === 'neet') return 'bg-gradient-to-r from-green-500 to-green-600';
    return 'bg-gradient-to-r from-purple-500 to-purple-600';
  };

  return (
    <div className={`h-[calc(100vh-6rem)] w-full flex flex-col ${isDark ? 'bg-gray-900' : 'bg-transparent'} transition-colors duration-300`}>
      <div className="w-full px-[50px] py-4 flex flex-col flex-1 overflow-hidden">
        {/* Compact Mode Selector */}
        <div className="mb-3 w-full flex-shrink-0">
          <div className={`inline-flex items-center space-x-1 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border rounded-lg p-1 shadow-sm`}>
          {modes.map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.value}
                onClick={() => setMode(m.value)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition-all text-xs font-medium ${
                  mode === m.value
                    ? `${m.color} text-white shadow-sm`
                    : isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }`}
                title={m.description}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{m.label}</span>
              </button>
            );
          })}
        </div>
        <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
          {React.createElement(currentMode.icon, { className: "w-3 h-3 inline mr-1" })}
          {currentMode.description}
        </p>
      </div>

        {/* Chat Messages or Welcome Screen */}
        <div className="flex-1 overflow-y-auto mb-4 space-y-5 scrollbar-thin max-w-7xl mx-auto w-full">
          {messages.length === 0 ? (
            // Welcome Screen for selected mode
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full"
            >
              <div className={`max-w-4xl mx-auto text-center space-y-4 p-6 ${isDark ? `${currentMode.darkBg} border ${currentMode.borderDark}` : `${currentMode.lightBg} border ${currentMode.borderLight}`} rounded-2xl shadow-lg`}>
              {/* Mode Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 ${currentMode.color} rounded-full shadow-xl`}>
                {React.createElement(currentMode.icon, { className: "w-8 h-8 text-white" })}
              </div>

              {/* Mode Title */}
              <div>
                <h1 className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>
                  {currentMode.label} Mode
                </h1>
                <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  {currentMode.description}
                </p>
              </div>

              {/* Mode-Specific Content */}
              {mode === 'general' && (
                <div className={`space-y-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p className="text-base font-semibold">📚 What I'll help you with:</p>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">📖 Comprehensive Learning</div>
                      <div className="text-xs">Detailed explanations</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">🧬 Advanced Concepts</div>
                      <div className="text-xs">In-depth mechanisms</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">🏥 Clinical Correlations</div>
                      <div className="text-xs">Real-world applications</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">💡 Interesting Facts</div>
                      <div className="text-xs">Fascinating trivia</div>
                    </div>
                  </div>
                  <p className="text-xs italic">Perfect for understanding medical concepts thoroughly!</p>
                </div>
              )}

              {mode === 'neet' && (
                <div className={`space-y-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p className="text-base font-semibold">🎯 NEET Exam Preparation:</p>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">📚 70% NCERT Focus</div>
                      <div className="text-xs">Class 11 & 12 Biology</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">🎓 30% Exam Strategy</div>
                      <div className="text-xs">NEET tips & patterns</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">🧠 Memory Tricks</div>
                      <div className="text-xs">Mnemonics & revision</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">⚡ High-Yield Topics</div>
                      <div className="text-xs">Frequently asked</div>
                    </div>
                  </div>
                  <p className="text-xs italic">Your dedicated NEET preparation partner! 🏆</p>
                </div>
              )}

              {mode === 'exam' && (
                <div className={`space-y-3 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  <p className="text-base font-semibold">📝 Exam Success Strategy:</p>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">🎯 High-Scoring Topics</div>
                      <div className="text-xs">Mark-worthy concepts</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">📊 Mark Distribution</div>
                      <div className="text-xs">Strategic preparation</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">⏰ Time-Saving Tips</div>
                      <div className="text-xs">Efficient shortcuts</div>
                    </div>
                    <div className={`p-3 ${isDark ? 'bg-gray-800/50' : 'bg-white/50'} rounded-lg`}>
                      <div className="font-semibold text-sm mb-0.5">✅ Quick Revision</div>
                      <div className="text-xs">Points & formulas</div>
                    </div>
                  </div>
                  <p className="text-xs italic">Maximize your marks with smart studying! 💯</p>
                </div>
              )}

              {/* Call to Action */}
              <div className={`pt-3 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                  Ready to start learning? Type your question below! 👇
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          // Chat Messages
          <>
            {messages.map((message, index) => (
          <motion.div
            key={message.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex items-start space-x-4 max-w-5xl ${
                message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              {/* Avatar */}
              <div
                className={`flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center shadow-lg ${
                  message.type === 'user'
                    ? getUserGradient(message.mode || mode)
                    : message.isError
                    ? 'bg-red-500'
                    : currentMode.color
                }`}
              >
                {message.type === 'user' ? (
                  <User className="w-6 h-6 text-white" />
                ) : (
                  <Bot className="w-6 h-6 text-white" />
                )}
              </div>

              {/* Message Content */}
              <div
                className={`flex-1 px-5 py-4 rounded-xl shadow-sm ${
                  message.type === 'user'
                    ? `${getUserGradient(message.mode || mode)} text-white`
                    : message.isError
                    ? isDark ? 'bg-red-900/30 border border-red-800' : 'bg-red-50 border border-red-200'
                    : isDark ? `${currentMode.darkBg} border ${currentMode.borderDark}` : `${currentMode.lightBg} border ${currentMode.borderLight}`
                }`}
                style={{ lineHeight: '1.7' }}
              >
                <div className={`markdown-content text-base leading-relaxed ${
                  message.type === 'user' 
                    ? 'text-white' 
                    : isDark ? 'text-gray-200' : 'text-gray-800'
                }`}>
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
                
                {message.agent && !message.isError && (
                  <div className={`mt-2 pt-2 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} flex items-center space-x-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                    <Sparkles className="w-3 h-3" />
                    <span>{message.agent}</span>
                  </div>
                )}
                
                {/* Action Buttons for AI Responses */}
                {message.type === 'bot' && !message.isError && (
                  <div className={`mt-3 pt-2 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'} flex items-center space-x-2`}>
                    {/* Copy Button */}
                    <button
                      onClick={() => handleCopy(message.content, index)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs transition-all ${
                        copiedIndex === index
                          ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600'
                          : isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
                      }`}
                      title="Copy response"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>

                    {/* Like Button */}
                    <button
                      onClick={() => handleLike(index)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs transition-all ${
                        feedback[index] === 'like'
                          ? isDark ? 'bg-green-900/30 text-green-400' : 'bg-green-100 text-green-600'
                          : isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
                      }`}
                      title="Good response"
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${feedback[index] === 'like' ? 'fill-current' : ''}`} />
                      <span>Like</span>
                    </button>

                    {/* Dislike Button */}
                    <button
                      onClick={() => handleDislike(index)}
                      className={`flex items-center space-x-1 px-2 py-1 rounded-md text-xs transition-all ${
                        feedback[index] === 'dislike'
                          ? isDark ? 'bg-red-900/30 text-red-400' : 'bg-red-100 text-red-600'
                          : isDark ? 'hover:bg-gray-700 text-gray-400 hover:text-gray-200' : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
                      }`}
                      title="Bad response"
                    >
                      <ThumbsDown className={`w-3.5 h-3.5 ${feedback[index] === 'dislike' ? 'fill-current' : ''}`} />
                      <span>Dislike</span>
                    </button>
                  </div>
                )}
                
                <div className={`mt-1 text-xs ${message.type === 'user' ? 'text-white/80' : isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          </motion.div>
        ))}

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-11 h-11 rounded-full ${currentMode.color} flex items-center justify-center shadow-lg`}>
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div className={`${isDark ? `${currentMode.darkBg} border ${currentMode.borderDark}` : `${currentMode.lightBg} border ${currentMode.borderLight}`} px-5 py-4 rounded-xl shadow-sm`}>
                    <div className={`flex items-center space-x-2 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span className="text-base">Thinking...</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </>
        )}

        <div ref={messagesEndRef} />
      </div>

        {/* Quick Questions */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-3 grid grid-cols-2 sm:grid-cols-4 gap-2 w-full flex-shrink-0"
          >
            {quickQuestions.map((q, index) => {
              const Icon = q.icon;
              return (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(q.text)}
                  className={`flex items-center space-x-2 p-2.5 ${isDark ? 'bg-gray-800 border-gray-700 hover:bg-gray-750' : 'bg-white border-gray-200 hover:border-primary-300'} border rounded-lg hover:shadow-md transition-all text-left`}
                >
                  <Icon className={`w-4 h-4 ${q.color} flex-shrink-0`} />
                  <span className={`text-xs ${isDark ? 'text-gray-300' : 'text-gray-700'} line-clamp-2`}>{q.text}</span>
                </button>
              );
            })}
          </motion.div>
        )}

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="relative w-full flex-shrink-0">
          <div className="flex items-end space-x-2">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                adjustTextareaHeight();
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
              placeholder={`Ask ${currentMode.label} question...`}
              rows="1"
              className={`flex-1 px-5 py-3 overflow-y-auto ${isDark ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500' : 'bg-white border-gray-300 text-gray-900 placeholder-gray-400'} border rounded-xl shadow-lg focus:ring-2 focus:ring-${currentMode.value === 'general' ? 'blue' : currentMode.value === 'neet' ? 'green' : 'purple'}-400 outline-none text-sm transition-all resize-none overflow-hidden`}
              style={{ minHeight: '48px', maxHeight: '200px' }}
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className={`p-3 ${currentMode.color} ${currentMode.hoverColor} text-white rounded-xl hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex-shrink-0`}
              title="Send message (Enter)"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5" />
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AskMode;
