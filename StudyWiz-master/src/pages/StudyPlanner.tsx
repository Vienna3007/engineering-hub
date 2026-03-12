import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, BookOpen, Clock, Calendar as CalendarIcon, BarChart, Trash2, Sunrise, Sun, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

// --- Firebase Imports ---
import { getFirestore, collection, addDoc, onSnapshot, updateDoc, deleteDoc, doc, query, orderBy } from 'firebase/firestore';
import { app } from '../firebaseConfig.ts';
// --- End Firebase Imports ---

// Initialize Firestore
const db = getFirestore(app);

// --- Constants and Types ---
const SESSIONS_COLLECTION = 'studySessions'; // Firestore collection name
const slots = ['Morning', 'Afternoon', 'Evening'] as const;
type Slot = typeof slots[number];

interface StudySession {
  id: string; // Firestore document ID
  subject: string;
  duration: number;
  date: string; // Store as ISO string (YYYY-MM-DD) for simplicity with date inputs
  slot: Slot;
  completed: boolean;
}

const subjects = [
  'Mathematics', 'Physics', 'Chemistry', 'Computer Science',
  'Electronics', 'English', 'Engineering Drawing'
];

const subjectColors: Record<string, string> = {
  'Mathematics': '#FF6B6B', 'Physics': '#4ECDC4', 'Chemistry': '#45B7D1',
  'Computer Science': '#FFA07A', 'Electronics': '#A18CD1', 'English': '#84DCC6',
  'Engineering Drawing': '#FFD166'
};
// --- End Constants and Types ---

export default function StudyPlanner() {
  const navigate = useNavigate();
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isInitialLoadComplete, setIsInitialLoadComplete] = useState(false);
  const [newSession, setNewSession] = useState({
    subject: subjects[0],
    duration: 60,
    date: new Date().toISOString().split('T')[0],
    slot: slots[0],
  });

  // --- Refs for Audio elements ---
  const notificationSound = useRef<HTMLAudioElement | null>(null);
  const graphUpSound = useRef<HTMLAudioElement | null>(null);
  const graphDownSound = useRef<HTMLAudioElement | null>(null);

  // --- Initialize Audio ---
  useEffect(() => {
    // Ensure sounds are in the /public/sounds/ directory
    notificationSound.current = new Audio('/sounds/notification.mp3');
    graphUpSound.current = new Audio('/sounds/graph-up.mp3');
    graphDownSound.current = new Audio('/sounds/graph-down.mp3');

    notificationSound.current.load();
    graphUpSound.current.load();
    graphDownSound.current.load();

    const audioRefs = [notificationSound, graphUpSound, graphDownSound];
    audioRefs.forEach(ref => {
      if (ref.current) {
        ref.current.onerror = (e) => {
          console.error("Error loading audio:", ref.current?.src, e);
        };
      }
    });
  }, []);

  // --- Function to play sound safely ---
  const playSound = (audioRef: React.RefObject<HTMLAudioElement>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; // Rewind to start
      audioRef.current.play().catch(error => {
        console.warn("Sound playback failed:", error);
      });
    } else {
      console.warn("Audio element not ready or not found:", audioRef);
    }
  };

  // --- Firestore Data Fetching (Real-time) ---
  useEffect(() => {
    const sessionsCollectionRef = collection(db, SESSIONS_COLLECTION);
    const q = query(sessionsCollectionRef, orderBy("date"));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const fetchedSessions: StudySession[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedSessions.push({
          id: doc.id,
          subject: data.subject,
          duration: data.duration,
          date: data.date,
          slot: data.slot as Slot,
          completed: data.completed ?? false,
        });
      });

      fetchedSessions.sort((a, b) => {
        const dateComparison = a.date.localeCompare(b.date);
        if (dateComparison !== 0) return dateComparison;
        return slots.indexOf(a.slot) - slots.indexOf(b.slot);
      });

      setSessions(fetchedSessions);
      if (!isInitialLoadComplete) {
        setIsInitialLoadComplete(true);
      }
    }, (error) => {
      console.error("Error fetching sessions: ", error);
      if (!isInitialLoadComplete) {
        setIsInitialLoadComplete(true);
      }
    });

    return () => unsubscribe();
  }, [isInitialLoadComplete]); // Dependency array

  // --- Calculate Chart Data ---
  const chartData = subjects.map(subject => ({
    subject,
    minutes: sessions
      .filter(session => session.subject === subject && session.completed)
      .reduce((acc, session) => acc + session.duration, 0),
    color: subjectColors[subject]
  }));

  // --- Add Session ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sessionData = {
      ...newSession,
      completed: false,
    };

    try {
      const docRef = await addDoc(collection(db, SESSIONS_COLLECTION), sessionData);
      console.log("Document written with ID: ", docRef.id);
      playSound(notificationSound);
      
      // --- Close the form on successful addition ---
      setShowForm(false);
      setNewSession({
        subject: subjects[0],
        duration: 60,
        date: new Date().toISOString().split('T')[0],
        slot: slots[0],
      });
    } catch (error) {
      console.error("Error adding session: ", error);
    }
  };

  // --- Toggle Session Completion ---
  const toggleComplete = async (id: string) => {
    try {
      const sessionRef = doc(db, SESSIONS_COLLECTION, id);
      const session = sessions.find(s => s.id === id);
      
      if (session) {
        await updateDoc(sessionRef, {
          completed: !session.completed
        });
        
        // Play appropriate sound based on completion status
        if (!session.completed) {
          playSound(graphUpSound);
        } else {
          playSound(graphDownSound);
        }
      }
    } catch (error) {
      console.error("Error updating session: ", error);
    }
  };

  // --- Delete Session ---
  const deleteSession = async (id: string) => {
    try {
      await deleteDoc(doc(db, SESSIONS_COLLECTION, id));
      playSound(notificationSound);
    } catch (error) {
      console.error("Error deleting session: ", error);
    }
  };

  // --- Get Slot Icon ---
  const getSlotIcon = (slot: Slot) => {
    switch (slot) {
      case 'Morning':
        return <Sunrise className="w-5 h-5" />;
      case 'Afternoon':
        return <Sun className="w-5 h-5" />;
      case 'Evening':
        return <Moon className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto py-8 px-4"
    >
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center text-indigo-600 dark:text-indigo-300 hover:text-indigo-800 dark:hover:text-indigo-100 transition-colors"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back
      </button>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600 dark:from-indigo-300 dark:to-purple-400">
            Study Planner
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mt-2">
            Track your study sessions and monitor your progress
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-6 py-3 rounded-xl shadow-lg"
        >
          Plan Study Session
        </motion.button>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center mb-4">
            <BarChart className="w-6 h-6 text-indigo-500 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              Study Progress
            </h2>
          </div>
          <div className="bg-gradient-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-xl p-6 h-96 border border-indigo-100 dark:border-gray-700">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsBarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="subject" 
                  angle={-45} 
                  textAnchor="end" 
                  height={100} 
                  tick={{ fill: '#64748B' }}
                />
                <YAxis 
                  label={{ 
                    value: 'Minutes', 
                    angle: -90, 
                    position: 'insideLeft',
                    fill: '#64748B'
                  }} 
                  tick={{ fill: '#64748B' }}
                />
                <Tooltip 
                  contentStyle={{
                    background: '#1E293B',
                    borderColor: '#334155',
                    borderRadius: '0.5rem',
                    color: '#F8FAFC'
                  }}
                />
                <Bar dataKey="minutes">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </RechartsBarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div>
          <div className="flex items-center mb-4">
            <BookOpen className="w-6 h-6 text-indigo-500 mr-2" />
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
              Planned Sessions
            </h2>
          </div>
          <div className="space-y-4 max-h-[30rem] overflow-y-auto pr-2">
            {sessions.length === 0 ? (
              <div className="bg-gradient-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-lg p-8 text-center border border-indigo-100 dark:border-gray-700">
                <BookOpen className="w-12 h-12 mx-auto text-indigo-300 dark:text-indigo-500 mb-4" />
                <h3 className="text-xl font-medium text-gray-700 dark:text-gray-300 mb-2">
                  No study sessions planned yet
                </h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Add your first study session to get started
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg"
                >
                  Plan Session
                </button>
              </div>
            ) : (
              sessions.map((session) => (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl shadow-lg p-6 flex items-center justify-between border-l-8"
                  style={{
                    borderLeftColor: session.completed 
                      ? '#10B981' 
                      : subjectColors[session.subject]
                  }}
                >
                  <div className="flex items-center">
                    <div 
                      className="p-3 rounded-xl mr-4 shadow-md"
                      style={{
                        background: subjectColors[session.subject],
                        color: 'white'
                      }}
                    >
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
                        {session.subject}
                      </h3>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1 space-x-4">
                        <span className="flex items-center">
                          <CalendarIcon className="w-4 h-4 mr-1" />
                          {new Date(session.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {session.duration} min
                        </span>
                        <span className="flex items-center">
                          {getSlotIcon(session.slot)}
                          <span className="ml-1">{session.slot}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => toggleComplete(session.id)}
                      className={`p-2 rounded-full ${
                        session.completed 
                          ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300' 
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300'
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </button>
                    <button
                      onClick={() => deleteSession(session.id)}
                      className="p-2 rounded-full bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 w-full max-w-md"
            >
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Plan Study Session
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Subject
                  </label>
                  <select
                    value={newSession.subject}
                    onChange={(e) => setNewSession({ ...newSession, subject: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                  >
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Duration (minutes)
                  </label>
                  <input
                    type="number"
                    min="15"
                    step="15"
                    value={newSession.duration}
                    onChange={(e) => setNewSession({ ...newSession, duration: parseInt(e.target.value) })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={newSession.date}
                    onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Time of Day
                  </label>
                  <select
                    value={newSession.slot}
                    onChange={(e) => setNewSession({ ...newSession, slot: e.target.value as Slot })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:border-gray-600"
                  >
                    {slots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg"
                  >
                    Add Session
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}