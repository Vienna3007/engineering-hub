import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Sparkles, Lightbulb, Target, Users, BarChart2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Question {
  id: number;
  text: string;
  options: string[];
}

const questions: Question[] = [
  {
    id: 1,
    text: "How do you prefer to solve complex problems?",
    options: [
      "Break them down into smaller parts",
      "Look for patterns and connections",
      "Discuss with others",
      "Trust your intuition"
    ]
  },
  {
    id: 2,
    text: "In a group project, what role do you naturally take?",
    options: [
      "Leader and organizer",
      "Creative idea generator",
      "Detail-oriented executor",
      "Mediator and team player"
    ]
  },
  {
    id: 3,
    text: "How do you prefer to learn new concepts?",
    options: [
      "Through practical examples",
      "Through theoretical understanding",
      "Through visual aids",
      "Through discussion and debate"
    ]
  },
  {
    id: 4,
    text: "What motivates you most in your studies?",
    options: [
      "Achieving specific goals",
      "Understanding complex concepts",
      "Helping others learn",
      "Personal growth and development"
    ]
  },
  {
    id: 5,
    text: "How do you handle deadlines and pressure?",
    options: [
      "Plan ahead and work systematically",
      "Work best under pressure",
      "Balance work with breaks",
      "Adapt and adjust as needed"
    ]
  }
];

const personalityTypes = {
  "00000": "Analytical Problem Solver",
  "11111": "Creative Innovator",
  "22222": "Practical Implementer",
  "33333": "Collaborative Leader"
};

export default function PersonalityTest() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const getPersonalityType = () => {
    const key = answers.join('');
    return personalityTypes[key as keyof typeof personalityTypes] || "Balanced Achiever";
  };

  const getRecommendations = () => {
    const type = getPersonalityType();
    switch (type) {
      case "Analytical Problem Solver":
        return [
          "Research-oriented engineering roles",
          "System architecture and design",
          "Data science and analytics positions",
          "Technical writing and documentation"
        ];
      case "Creative Innovator":
        return [
          "Product development and R&D",
          "UI/UX design engineering",
          "Innovation consulting",
          "Technical solution architect"
        ];
      case "Practical Implementer":
        return [
          "Software development engineering",
          "DevOps and cloud engineering",
          "Quality assurance engineering",
          "Technical project management"
        ];
      default:
        return [
          "Engineering team leadership",
          "Technical consulting",
          "Product management",
          "Engineering education and training"
        ];
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-indigo-50 dark:from-gray-900 dark:to-indigo-900/20">
      {/* Decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-purple-200 dark:bg-purple-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-indigo-200 dark:bg-indigo-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-64 h-64 bg-blue-200 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>

        <div className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          {!showResults ? (
            <div className="p-8">
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-indigo-100 dark:bg-indigo-900/50 p-2 rounded-lg">
                    <Lightbulb className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Engineering Personality Assessment
                  </h1>
                </div>
                
                <div className="mb-2 flex justify-between text-sm font-medium text-gray-600 dark:text-gray-400">
                  <span>Progress</span>
                  <span>Question {currentQuestion + 1} of {questions.length}</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <motion.div
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2.5 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                    transition={{ duration: 0.5, type: 'spring' }}
                  />
                </div>
              </div>

              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                <h2 className="text-2xl font-semibold text-gray-900 dark:text-white leading-snug">
                  {questions[currentQuestion].text}
                </h2>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(index)}
                      className={`w-full p-5 text-left rounded-xl transition-all duration-200 flex items-start
                        ${answers[currentQuestion] === index 
                          ? 'bg-indigo-50 dark:bg-indigo-900/30 border-2 border-indigo-200 dark:border-indigo-700 shadow-sm'
                          : 'bg-white/70 dark:bg-gray-700/80 border border-gray-200 dark:border-gray-600 hover:border-indigo-300 dark:hover:border-indigo-500 hover:shadow-md'}`}
                    >
                      {answers[currentQuestion] === index ? (
                        <CheckCircle2 className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-4 flex-shrink-0" />
                      ) : (
                        <Circle className="w-6 h-6 text-gray-400 dark:text-gray-500 mr-4 flex-shrink-0" />
                      )}
                      <span className="text-gray-800 dark:text-gray-200 text-lg">{option}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="p-8"
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-2/3">
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                    Your Engineering Personality
                  </h1>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-6 mb-8 border border-indigo-100 dark:border-indigo-900 shadow-inner"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-white dark:bg-gray-800 p-3 rounded-xl shadow">
                        {personalityIcons[getPersonalityType() as keyof typeof personalityIcons]}
                      </div>
                      <h2 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300">
                        {getPersonalityType()}
                      </h2>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-lg">
                      {personalityDescriptions[getPersonalityType() as keyof typeof personalityDescriptions]}
                    </p>
                  </motion.div>

                  <div className="space-y-6">
                    <h3 className="text-2xl font-semibold text-gray-900 dark:text-white flex items-center gap-3">
                      <Sparkles className="w-6 h-6 text-yellow-500" />
                      <span>Career Recommendations</span>
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {getRecommendations().map((recommendation, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          className="bg-white/80 dark:bg-gray-700/80 rounded-xl p-5 shadow-lg border border-gray-100 dark:border-gray-600 hover:shadow-xl transition-shadow"
                        >
                          <div className="flex items-start gap-3">
                            <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg mt-0.5">
                              <CheckCircle2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <p className="text-gray-800 dark:text-gray-200 font-medium">{recommendation}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setCurrentQuestion(0);
                      setAnswers([]);
                      setShowResults(false);
                    }}
                    className="mt-8 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-8 py-4 rounded-xl text-lg font-medium shadow-lg hover:shadow-xl transition-all"
                  >
                    Retake Assessment
                  </motion.button>
                </div>
                
                <div className="md:w-1/3">
                  <div className="bg-gray-50/80 dark:bg-gray-800/80 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 sticky top-8">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                      <Users className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                      <span>Your Answers</span>
                    </h3>
                    <div className="space-y-4">
                      {questions.map((q, i) => (
                        <div key={q.id} className="border-b border-gray-200 dark:border-gray-700 pb-4 last:border-0">
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Q{i+1}</p>
                          <p className="text-gray-700 dark:text-gray-300 font-medium">
                            {answers[i] !== undefined ? q.options[answers[i]] : "Not answered"}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Add this to your global CSS or style tag */}
      <style jsx global>{`
        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

// Add these outside the component if they're not already defined
const personalityIcons = {
  "Analytical Problem Solver": <BarChart2 className="w-6 h-6" />,
  "Creative Innovator": <Sparkles className="w-6 h-6" />,
  "Practical Implementer": <Target className="w-6 h-6" />,
  "Collaborative Leader": <Users className="w-6 h-6" />,
  "Balanced Achiever": <Lightbulb className="w-6 h-6" />
};

const personalityDescriptions = {
  "Analytical Problem Solver": "You excel at breaking down complex systems into manageable components. Your logical approach and attention to detail make you excellent at system design and optimization.",
  "Creative Innovator": "You thrive on generating novel ideas and unconventional solutions. Your ability to see connections others miss makes you valuable in product development and R&D.",
  "Practical Implementer": "You're the person who turns ideas into reality. Your methodical approach and focus on execution make you excellent at software development and implementation.",
  "Collaborative Leader": "You naturally bring people together and facilitate teamwork. Your communication skills and emotional intelligence make you effective in leadership and coordination roles.",
  "Balanced Achiever": "You combine multiple strengths and adapt to different situations. Your versatility makes you valuable across various roles in the engineering field."
};