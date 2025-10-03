import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, GraduationCap, Calendar } from 'lucide-react';
import ClinicalCase from './advanced/ClinicalCase';
import NEETQuiz from './advanced/NEETQuiz';
import StudyPlan from './advanced/StudyPlan';
import { useTheme } from '../context/ThemeContext';

const AdvancedMode = () => {
  const [activeTab, setActiveTab] = useState('clinical'); // 'clinical', 'neet', 'study'
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const tabs = [
    {
      id: 'clinical',
      name: 'Clinical Case',
      icon: Stethoscope,
      description: 'Practice with realistic patient scenarios',
      color: 'medical',
    },
    {
      id: 'neet',
      name: 'NEET Quiz',
      icon: GraduationCap,
      description: 'Test your knowledge with exam-style questions',
      color: 'primary',
    },
    {
      id: 'study',
      name: 'Study Plan',
      icon: Calendar,
      description: 'Get personalized learning roadmap',
      color: 'green',
    },
  ];

  return (
    <div className={`h-[calc(100vh-6rem)] w-full px-4 sm:px-6 lg:px-12 py-6 flex flex-col ${isDark ? 'bg-gray-900' : 'bg-transparent'} transition-colors duration-300`}>
      {/* Tab Navigation */}
      <div className="mb-6 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`relative p-6 inset-0 rounded-2xl border-2 transition-all ${isActive
                    ? `border-${tab.color}-500 ${isDark ? `${tab.color === 'medical' ? 'bg-red-900/30' : tab.color === 'primary' ? 'bg-blue-900/30' : 'bg-green-900/30'}` : `bg-${tab.color}-50`} shadow-lg`
                    : isDark ? 'border-gray-700 bg-gray-800 hover:border-gray-600 hover:shadow-md' : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
                  }`}
              >
                <div className="flex items-start space-x-4">
                  <div
                    className={`p-3 rounded-xl ${isActive
                        ? tab.color === 'medical'
                          ? 'bg-medical-500'
                          : tab.color === 'primary'
                            ? 'bg-primary-500'
                            : 'bg-green-500'
                        : isDark ? 'bg-gray-700' : 'bg-gray-100'
                      } transition-colors`}
                  >
                    <Icon
                      className={`w-6 h-6 ${isActive ? 'text-white' : isDark ? 'text-gray-400' : 'text-gray-600'
                        }`}
                    />
                  </div>
                  <div className="flex-1 text-left">
                    <h3
                      className={`text-lg font-semibold mb-1 ${isActive ? (isDark ? 'text-white' : 'text-gray-900') : (isDark ? 'text-gray-300' : 'text-gray-700')
                        }`}
                    >
                      {tab.name}
                    </h3>
                    <p
                      className={`text-sm ${isActive ? (isDark ? 'text-gray-400' : 'text-gray-600') : (isDark ? 'text-gray-500' : 'text-gray-500')
                        }`}
                    >
                      {tab.description}
                    </p>
                  </div>
                </div>

                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className={`absolute inset-0 `}
                    style={{ borderRadius: '1rem' }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-hidden bg-white rounded-2xl shadow-lg border border-gray-200">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="h-full"
        >
          {activeTab === 'clinical' && <ClinicalCase />}
          {activeTab === 'neet' && <NEETQuiz />}
          {activeTab === 'study' && <StudyPlan />}
        </motion.div>
      </div>
    </div>
  );
};

export default AdvancedMode;
