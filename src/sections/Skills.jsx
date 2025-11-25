import React from 'react';
import { motion } from 'framer-motion';

const skills = [
    { name: 'UIKit', level: '', color: 'bg-blue-500' },
    { name: 'SwiftUI', level: '', color: 'bg-yellow-400' },
    { name: 'Git', level: '', color: 'bg-cyan-400' },
    { name: 'macOs', level: '', color: 'bg-orange-500' },
    { name: 'cocoapods', level: '', color: 'bg-blue-600' },
    { name: 'mvvm', level: '', color: 'bg-red-500' },
    { name: 'Tailwind', level: '', color: 'bg-purple-500' },
    { name: 'Vite', level: '', color: 'bg-yellow-500' },
];

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        My Skills
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Here are the technologies and tools I work with to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {skills.map((skill, index) => (
                        <motion.div
                            key={skill.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700"
                        >
                            <div className={`w-12 h-12 rounded-lg ${skill.color} mb-4 flex items-center justify-center text-white font-bold text-xl`}>
                                {skill.name.charAt(0)}
                            </div>
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                                {skill.name}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {skill.level}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
