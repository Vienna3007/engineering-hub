import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Bell,
    Calendar,
    Brain,
    UserCircle2,
    MessageSquare,
    Plus
} from 'lucide-react';
import '../styles/cards.css';
import '../styles/image-background.css';
import ImageBackground from '../components/ImageBackground';

const features = [
    {
        path: '/reminders',
        icon: Bell,
        title: 'Reminders',
        description: 'Stay on top of your tasks with smart notifications',
        iconClass: 'text-purple-600 dark:text-purple-400',
        bgClass: 'bg-purple-50 dark:bg-purple-900/30'
    },
    {
        path: '/study-planner',
        icon: Calendar,
        title: 'Study Planner',
        description: 'AI-powered study schedule organization',
        iconClass: 'text-blue-600 dark:text-blue-400',
        bgClass: 'bg-blue-50 dark:bg-blue-900/30'
    },
    {
        path: '/ai-companion',
        icon: Brain,
        title: 'AI Study Companion',
        description: 'Your personal AI study assistant',
        iconClass: 'text-emerald-600 dark:text-emerald-400',
        bgClass: 'bg-emerald-50 dark:bg-emerald-900/30'
    },
    {
        path: '/personality-test',
        icon: UserCircle2,
        title: 'Personality Test',
        description: 'Discover your strengths and career path',
        iconClass: 'text-amber-600 dark:text-amber-400',
        bgClass: 'bg-amber-50 dark:bg-amber-900/30'
    },
    {
        path: '/interview-questions',
        icon: MessageSquare,
        title: 'Interview Questions',
        description: 'Prepare for campus placements',
        iconClass: 'text-rose-600 dark:text-rose-400',
        bgClass: 'bg-rose-50 dark:bg-rose-900/30'
    },
    {
        path: '/additional-features',
        icon: Plus,
        title: 'Additional Features',
        description: 'Explore more tools for success',
        iconClass: 'text-indigo-600 dark:text-indigo-400',
        bgClass: 'bg-indigo-50 dark:bg-indigo-900/30'
    }
];

const AnimatedBackground = () => {
    const [rotation, setRotation] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setRotation((prevRotation) => prevRotation + 0.2);
        }, 20);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div
            className="absolute inset-0 overflow-hidden opacity-40"
            style={{ zIndex: -1 }}
        >
            <motion.div
                className="absolute w-full h-full bg-gradient-to-br from-sky-400 via-blue-500 to-blue-600"
                style={{
                    rotate: `${rotation}deg`,
                    scale: 1.2,
                }}
            />
        </div>
    );
};

const Footer = () => {
    return (
        <footer className="bg-gray-900 dark:bg-gray-800 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <p className="text-center text-gray-500 dark:text-gray-400">
                    © {new Date().getFullYear()} StudyWiz. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

const HeroImage = () => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-20 md:mt-24 lg:mt-28 rounded-xl overflow-hidden shadow-xl"
        >
            <div className="relative aspect-w-16 aspect-h-9">
                <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                    alt="Students collaborating"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/40 to-transparent flex items-end p-8">
                    <div className="text-white">
                        <h3 className="text-2xl md:text-3xl font-bold mb-2">Unlock your potential</h3>
                        <p className="text-gray-200 max-w-2xl">Join StudyWiz today and transform your academic journey!</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default function Home() {
    return (
        <div className="relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-20 relative z-10">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                        Welcome to <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">StudyWiz</span>
                    </h1>
                    <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
                        Your all-in-one platform for academic excellence and career success
                    </p>
                </motion.div>

                {/* Features Grid with Animated Cards */}
                <div className="cards-container">
                    {features.map((feature, index) => (
                        <Link key={feature.path} to={feature.path}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className={`e-card playing ${
                                    feature.path === '/reminders' ? 'reminders-card' :
                                    feature.path === '/study-planner' ? 'study-planner-card' :
                                    feature.path === '/ai-companion' ? 'ai-companion-card' : ''
                                }`}
                            >
                                <div className="wave"></div>
                                <div className="wave"></div>
                                <div className="wave"></div>
                                <div className="infotop">
                                    <feature.icon className="icon mx-auto" />
                                    <div className="card-title">{feature.title}</div>
                                    <div className="name">{feature.description}</div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>

                {/* Hero Image with Gradient Overlay */}
                <HeroImage />
            </div>
            <Footer />
        </div>
    );
}