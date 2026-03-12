import React, { useState } from 'react';
import { ArrowLeft, Search, Filter, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface Question {
  id: number;
  category: string;
  question: string;
  answer: string;
}

const questions: Question[] = [
  {
    id: 1,
    category: "Technical",
    question: "What is the difference between process and thread?",
    answer: "A process is an independent program with its own memory space, while a thread is a lightweight unit of execution within a process that shares the same memory space with other threads in the same process."
  },
  {
    id: 2,
    category: "Technical",
    question: "Explain SOLID principles in object-oriented programming.",
    answer: "SOLID stands for Single Responsibility, Open-Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion principles. These principles help create more maintainable, flexible, and scalable software."
  },
  {
    id: 3,
    category: "HR",
    question: "Where do you see yourself in 5 years?",
    answer: "This question evaluates your career goals and ambitions. Focus on professional growth, leadership aspirations, and continuous learning in your field."
  },
  {
    id: 4,
    category: "Aptitude",
    question: "If a train travels 300 km in 4 hours, what is its speed in m/s?",
    answer: "Speed = 300 km/4 h = 75 km/h\nConverting to m/s: 75 * (1000/3600) = 20.83 m/s"
  },
  {
    id: 5,
    category: "Technical",
    question: "What is the time complexity of QuickSort?",
    answer: "Average case: $\mathcal{O}(n \log n)$\nWorst case: $\mathcal{O}(n^2)$\nBest case: $\mathcal{O}(n \log n)$"
  },
  {
    id: 6,
    category: "HR",
    question: "Can you describe a challenging work situation and how you overcame it?",
    answer: "To overcome this, I took the initiative to reallocate tasks within the team based on individual strengths. I also volunteered to take on extra responsibilities to fill the gap left by the departing team member. We worked closely together to break the remaining work into smaller, manageable chunks and prioritised the most critical elements of the project."
  },
  {
    id: 7,
    category: "HR",
    question: " Describe your ideal work environment.",
    answer: "My perfect work environment would be one that is collaborative, innovative, and requires continuous learning. I like to work in teams where open communication is established and everyone can share their ideas with ease. "
  },
  {
    id: 8 ,
    category: "Technical",
    question: "Explain the difference between object-oriented and functional programming. ",
    answer: " Object-oriented programming organizes code into objects with encapsulated data and behavior, promoting modularity. Functional programming treats computation as the evaluation of mathematical functions, emphasizing immutability and avoiding side effects."
  },
  {
    id: 9,
    category: "Technical",
    question: " What is a RESTful API?",
    answer: "A RESTful API adheres to Representational State Transfer principles, using standard HTTP methods and stateless communication to enable interaction with web services. "
  },
  {
    id: 10,
    category: "Technical",
    question: "Describe a time when you optimized code performance. ",
    answer: "Provide a specific example detailing the problem, your approach, and the outcome. for example,I identified a bottleneck in a database query that was slowing down our application. By adding appropriate indexing and optimizing the query structure, we reduced response time by 40%. "
  },
  {
    id: 11,
    category: "Technical",
    question: " How do you ensure the security of a web application?",
    answer: "I implement HTTPS, validate and sanitize user inputs, use parameterized queries to prevent SQL injection, and regularly update dependencies to patch vulnerabilities. "
  },
  {
    id: 12,
    category: "Aptitude",
    question: "A project requires 8 workers to complete in 10 days. How many days will it take if 4 additional workers are added? ",
    answer: " Total work = 8 workers * 10 days = 80 worker-days. With 12 workers, it will take $\frac{80 \text{ worker-days}}{12 \text{ workers}} \approx 6.67$ days."
  },
  {
    id: 13,
    category: "Aptitude",
    question: " What is the next number in the sequence: 2, 6, 12, 20, 30, ...?",
    answer: " The differences between consecutive numbers are 4, 6, 8, 10, which increase by 2. The next difference should be 12, so the next number is 30 + 12 = 42."
  },
  {
    id: 14 ,
    category: "Aptitude",
    question: " If the probability of rain on any given day is 0.3, what is the probability that it will not rain tomorrow?",
    answer: "Probability of no rain = 1 - Probability of rain = 1 - 0.3 = 0.7. "
  },
  {
    id: 15,
    category: "Aptitude",
    question: "Simplify the expression: $5(2x - 3) - 3(4x + 5)$",
    answer: " Expand and combine like terms: $10x - 15 - 12x - 15 = -2x - 30$."
  },
  {
    id: 16,
    category: "HR",
    question: "What motivates you? ",
    answer: " Connect your personal motivations to the role and company values. for example : I am driven by opportunities to innovate and solve complex problems, aligning with your company's focus on cutting-edge technology."
  },
  {
    id: 17,
    category: "HR",
    question: " How do you handle stress and pressure?",
    answer: " Share techniques you use to manage stress and provide an example of a high-pressure situation you navigated successfully"
  },
  {
    id: 18,
    category: "HR",
    question: "Can you describe your experience with Diversity, Equity, and Inclusion (DEI) initiatives? ",
    answer: " Discuss specific DEI initiatives you've participated in or led. Highlight the outcomes and how they benefited the organization. for example:At my previous company, I initiated a mentorship program aimed at underrepresented groups, resulting in a 25% increase in diverse hires over two years."
  },
  {
    id: 19,
    category: "HR",
    question: " How do you handle conflict resolution in the workplace?",
    answer: " Describe a specific instance where you managed a conflict, focusing on the steps you took and the resolution achieved. for example :In a project dispute, I facilitated a meeting where each party voiced their concerns, leading to a compromise that satisfied all stakeholders."
  },
  {
    id: 20 ,
    category: "Aptitude",
    question: " If the ratio of boys to girls in a class is 3:2 and there are 30 students in total, how many girls are there?",
    answer: " Total parts = 3 + 2 = 5\nEach part = 30 ÷ 5 = 6\nGirls = 2 × 6 = 12"
  },
  {
    id: 21,
    category: "Aptitude",
    question: "If in a certain code, MOBILE is written as NPMCMF, how is LAPTOP written? ",
    answer: " Logic: Shift each letter by +1\nL → M, A → B, P → Q, T → U, O → P, P → Q"
  }
];

const categories = ["All", "Technical", "HR", "Aptitude"];

export default function InterviewQuestions() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filteredQuestions = questions.filter(q => {
    const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-gradient-to-br from-indigo-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 min-h-screen py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </button>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-8">
            <h1 className="text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              <span className="text-indigo-600 dark:text-indigo-400">Interview</span> Questions
            </h1>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="flex-1 relative rounded-md shadow-sm">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-700 rounded-md focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-gray-300"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Filter className="text-gray-400" />
                <div className="relative">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="block appearance-none w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700 dark:text-gray-300">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {filteredQuestions.map((q) => (
                <motion.div
                  key={q.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: q.id * 0.05 }}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
                    className="w-full text-left p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors focus:outline-none"
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <BookOpen className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
                      </div>
                      <div className="ml-4">
                        <div className="flex items-center mb-1">
                          <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-300">
                            {q.category}
                          </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                          {q.question}
                        </h3>
                      </div>
                    </div>
                  </button>
                  {expandedId === q.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="px-4 py-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700"
                    >
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                        {q.answer}
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}