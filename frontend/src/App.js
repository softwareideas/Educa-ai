import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, Menu, X, Sun, Moon, Lock } from 'lucide-react';
import AskMode from './components/AskMode';
import AdvancedMode from './components/AdvancedMode';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const [mode, setMode] = useState('ask'); // 'ask' or 'advanced'
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'} flex flex-col transition-colors duration-300`}>
      {/* Header */}
      <header className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} shadow-sm border-b sticky top-0 z-50 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-medical-500 rounded-xl flex items-center justify-center shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  Medical Learning AI
                </h1>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>World-Class Medical Education</p>
              </div>
            </div>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Mode Switcher */}
              <div className={`flex items-center space-x-2 ${isDark ? 'bg-gray-700' : 'bg-gray-100'} p-1 rounded-xl`}>
                <button
                  onClick={() => setMode('ask')}
                  className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                    mode === 'ask'
                      ? isDark ? 'bg-gray-600 text-white shadow-sm' : 'bg-white text-primary-600 shadow-sm'
                      : isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask Mode</span>
                </button>
                {/* <button
                  onClick={() => setMode('advanced')}
                  className={`px-6 py-2.5 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 relative ${
                    mode === 'advanced'
                      ? isDark ? 'bg-gray-600 text-white shadow-sm' : 'bg-white text-medical-600 shadow-sm'
                      : isDark ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900'
                  }`}
                  title="Coming Soon - Premium Feature"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Advanced</span>
                  <Lock className="w-3 h-3 text-yellow-500" />
                </button> */}
              </div>
              
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className={`p-2.5 rounded-lg transition-all ${isDark ? 'bg-gray-700 text-yellow-400 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Mode Switcher */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className={`md:hidden border-t ${isDark ? 'border-gray-700 bg-gray-800' : 'border-gray-200 bg-white'}`}
            >
              <div className="px-4 py-3 space-y-2">
                <button
                  onClick={() => {
                    setMode('ask');
                    setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                    mode === 'ask'
                      ? isDark ? 'bg-gray-700 text-white' : 'bg-primary-50 text-primary-600'
                      : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Ask Mode</span>
                </button>
                <button
                  onClick={() => {
                    setMode('advanced');
                    setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center space-x-2 justify-between ${
                    mode === 'advanced'
                      ? isDark ? 'bg-gray-700 text-white' : 'bg-medical-50 text-medical-600'
                      : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                  title="Coming Soon - Premium Feature"
                >
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5" />
                    <span>Advanced</span>
                  </div>
                  <Lock className="w-4 h-4 text-yellow-500" />
                </button>
                <button
                  onClick={() => {
                    toggleTheme();
                    setSidebarOpen(false);
                  }}
                  className={`w-full px-4 py-3 rounded-lg font-medium transition-all flex items-center space-x-2 ${
                    isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                  <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        <AnimatePresence mode="wait">
          {mode === 'ask' ? (
            <motion.div
              key="ask"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <AskMode />
            </motion.div>
          ) : (
            <motion.div
              key="advanced"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <AdvancedMode />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t py-1 transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4">
          <p className={`text-center text-xs ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Powered by AI • Medical Education
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
