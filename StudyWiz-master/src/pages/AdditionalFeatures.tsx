import React from 'react';
import { ArrowLeft, BookOpen, Calculator, Calendar, Clock, FileText, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const features = [
  {
    icon: Calculator,
    title: "GPA Calculator",
    description: "Calculate your semester and cumulative GPA easily",
    color: "bg-gradient-to-br from-purple-500 to-indigo-600",
    comingSoon: true
  },
  {
    icon: Calendar,
    title: "Exam Schedule",
    description: "Keep track of your upcoming exams and deadlines",
    color: "bg-gradient-to-br from-rose-500 to-pink-600",
    comingSoon: true
  },
  {
    icon: Clock,
    title: "Pomodoro Timer",
    description: "Stay focused with customizable study sessions",
    color: "bg-gradient-to-br from-amber-500 to-orange-600",
    comingSoon: true
  },
  {
    icon: FileText,
    title: "Notes Repository",
    description: "Store and organize your study materials",
    color: "bg-gradient-to-br from-emerald-500 to-teal-600",
    comingSoon: true
  },
  {
    icon: Users,
    title: "Study Groups",
    description: "Connect with peers for collaborative learning",
    color: "bg-gradient-to-br from-blue-500 to-cyan-600",
    comingSoon: true
  },
  {
    icon: BookOpen,
    title: "Resource Library",
    description: "Access curated educational resources",
    color: "bg-gradient-to-br from-violet-500 to-fuchsia-600",
    comingSoon: true
  }
];

export default function AdditionalFeatures() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto py-8 px-4 min-h-screen"
    >
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-indigo-100 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Dashboard
      </button>

      <div className="text-center mb-12">
        <motion.h1 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 mb-4"
        >
          Additional Features
        </motion.h1>
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        >
          Supercharge your academic journey with these powerful tools
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="relative group"
          >
            <div className={`absolute -inset-0.5 ${feature.color} rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-200`}></div>
            <div className="relative bg-white dark:bg-gray-800 rounded-xl p-6 h-full flex flex-col">
              {feature.comingSoon && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-3 py-1 text-xs font-bold rounded-bl-lg rounded-tr-lg">
                  Coming Soon
                </div>
              )}
              <div className={`flex items-center justify-center w-14 h-14 ${feature.color} rounded-xl mb-4 text-white`}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-4 flex-grow">
                {feature.description}
              </p>
              <button 
                className={`mt-auto w-full py-2 px-4 rounded-lg ${feature.color.replace('bg-gradient-to-br', 'bg-gradient-to-r')} text-white font-medium opacity-90 hover:opacity-100 transition`}
                disabled={feature.comingSoon}
              >
                {feature.comingSoon ? "Coming Soon" : "Explore"}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}