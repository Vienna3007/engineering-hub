import React, { useState, useEffect } from 'react';
import { ArrowLeft, Bell, Calendar, Clock, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import useSound from 'use-sound';
import toast from 'react-hot-toast';
import { format, parse } from 'date-fns';

// Firebase imports
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc, onSnapshot } from 'firebase/firestore';
import { app } from '../firebaseConfig.ts';

// Initialize Firestore
const db = getFirestore(app);

type ReminderType = 'Study' | 'Assignment' | 'Exam' | 'Project' | 'Other';

interface Reminder {
    id: string;
    title: string;
    type: ReminderType;
    date: string;
    time: string;
}

export default function Reminders() {
    const navigate = useNavigate();
    const [reminders, setReminders] = useState<Reminder[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [playReminderSound] = useSound('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    const [playButtonSound] = useSound('https://assets.mixkit.co/active_storage/sfx/1335/1335-preview.mp3');

    const [newReminder, setNewReminder] = useState({
        title: '',
        type: 'Study' as ReminderType,
        date: '',
        time: ''
    });

    // Function to fetch reminders from Firebase
    const fetchReminders = async () => {
        try {
            // Use onSnapshot for real-time updates
            onSnapshot(collection(db, "reminders"), (querySnapshot) => {
                const fetchedReminders: Reminder[] = [];
                querySnapshot.forEach((doc) => {
                    fetchedReminders.push({ id: doc.id, ...doc.data() } as Reminder);
                });
                setReminders(fetchedReminders);
            });
        } catch (error) {
            console.error("Error fetching reminders: ", error);
            toast.error("Failed to fetch reminders.");
        }
    };

    useEffect(() => {
        fetchReminders();
    }, []);  // Fetch only once on component mount, the onSnapshot will keep the state updated

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            // Add the new reminder to Firestore
            const docRef = await addDoc(collection(db, "reminders"), newReminder);
            const reminder: Reminder = { id: docRef.id, ...newReminder };  // Include Firestore-generated ID
            scheduleNotification(reminder);
            playButtonSound();
            toast.success('Reminder set successfully!');
            setShowForm(false);
            setNewReminder({ title: '', type: 'Study', date: '', time: '' });
        } catch (error) {
            console.error("Error adding reminder: ", error);
            toast.error("Failed to set reminder.");
        }
    };

    const scheduleNotification = (reminder: Reminder) => {
        const { date, time, title } = reminder;

        const reminderDateTime = parse(`${date} ${time}`, 'yyyy-MM-dd HH:mm', new Date());

        const timeDiff = reminderDateTime.getTime() - new Date().getTime();

        if (timeDiff > 0) {
            setTimeout(() => {
                playReminderSound();
                toast.success(`Reminder: ${title}`, { duration: 10000 });
            }, timeDiff);

            console.log(`Reminder "${title}" scheduled for ${format(reminderDateTime, 'MMM dd, yyyy HH:mm')}`);
        } else {
            console.log("Reminder time has already passed.");
            toast.error("Reminder time has already passed.");
        }
    };

    const handleDeleteReminder = async (id: string) => {
        try {
            await deleteDoc(doc(db, "reminders", id));
            toast.success('Reminder deleted successfully!');
        } catch (error) {
            console.error("Error deleting reminder: ", error);
            toast.error("Failed to delete reminder.");
        }
    };

    // Effect to schedule existing reminders on component mount
    useEffect(() => {
        reminders.forEach(scheduleNotification);
    }, [reminders, playReminderSound]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-7xl mx-auto py-8 px-4"
        >
            <button
                onClick={() => navigate(-1)}
                className="mb-6 flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
            </button>

            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Reminders
                </h1>
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center"
                >
                    <Plus className="w-5 h-5 mr-2" />
                    Add Reminder
                </button>
            </div>

            {showForm && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8"
                >
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Title
                            </label>
                            <input
                                type="text"
                                required
                                value={newReminder.title}
                                onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Type
                            </label>
                            <select
                                value={newReminder.type}
                                onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as ReminderType })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                            >
                                <option value="Study">Study</option>
                                <option value="Assignment">Assignment</option>
                                <option value="Exam">Exam</option>
                                <option value="Project">Project</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    required
                                    value={newReminder.date}
                                    onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                    Time
                                </label>
                                <input
                                    type="time"
                                    required
                                    value={newReminder.time}
                                    onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end space-x-3">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                            >
                                Set Reminder
                            </button>
                        </div>
                    </form>
                </motion.div>
            )}

            <div className="grid gap-4">
                {reminders.map((reminder) => (
                    <motion.div
                        key={reminder.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 flex items-center justify-between"
                    >
                        <div className="flex items-center">
                            <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full mr-4">
                                <Bell className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                    {reminder.title}
                                </h3>
                                <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mt-1 space-x-4">
                                    <span className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-1" />
                                        {format(new Date(reminder.date), 'MMM dd, yyyy')}
                                    </span>
                                    <span className="flex items-center">
                                        <Clock className="w-4 h-4 mr-1" />
                                        {reminder.time}
                                    </span>
                                    <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 rounded-full">
                                        {reminder.type}
                                    </span>
                                </div>
                            </div>
                        </div >
                        <div>
                            <button
                                onClick={() => handleDeleteReminder(reminder.id)}
                                className="text-red-500 hover:text-red-700"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                ))
                }
            </div >
        </motion.div >
    );
}