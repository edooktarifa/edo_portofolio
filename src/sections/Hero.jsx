import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Sparkles } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
    return (
        <section
            id="hero"
            className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 pt-20 relative overflow-hidden"
        >
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Subtle Gradient Orbs */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 dark:bg-blue-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-200 dark:bg-purple-900/30 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center relative z-10 gap-12">
                <div className="md:w-1/2 mt-10 md:mt-0">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                    >
                        <div className="inline-flex items-center px-3 py-1 mb-6 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-100 rounded-full dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800">
                            <span className="w-2 h-2 mr-2 bg-blue-500 rounded-full animate-pulse"></span>
                            Available for new projects
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
                            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Digital</span> <br />
                            Experiences.
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-lg leading-relaxed">
                            I'm <span className="font-semibold text-gray-900 dark:text-white">Edo</span>, a iOS Developer turning ideas into real-world products with modern iOS technologies.
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <a
                                href="/assets/edo_oktarifa_cv.pdf"
                                download
                                className="flex items-center px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl font-medium"
                            >
                                <Download size={20} className="mr-2" />
                                Download CV
                            </a>
                            <Link
                                to="contact"
                                smooth={true}
                                duration={500}
                                className="flex items-center px-8 py-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all transform hover:-translate-y-1 cursor-pointer shadow-sm hover:shadow-md font-medium"
                            >
                                <Mail size={20} className="mr-2" />
                                Contact Me
                            </Link>
                        </div>
                    </motion.div>
                </div>

                <div className="md:w-1/2 flex justify-center relative perspective-1000">
                    <motion.div
                        initial={{ opacity: 0, rotateY: -10, scale: 0.9 }}
                        animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative"
                    >
                        {/* Tilted Background Card */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl transform rotate-6 scale-105 opacity-20 blur-lg"></div>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-3xl transform rotate-3 translate-x-2 translate-y-2"></div>

                        {/* Main Image Container */}
                        <div className="relative w-72 h-80 md:w-96 md:h-[28rem] bg-gray-200 dark:bg-gray-800 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                            <img
                                src="/assets/me.png"
                                alt="Edo"
                                className="w-full h-full object-cover"
                            />

                            {/* Glassmorphism Overlay at bottom */}
                            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                                <p className="font-bold text-lg">Edo</p>
                                <p className="text-sm text-gray-300">iOS Developer</p>
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 flex items-center gap-3"
                        >
                            <div className="p-2 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg text-yellow-600 dark:text-yellow-400">
                                <Sparkles size={20} />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Experience</p>
                                <p className="text-sm font-bold text-gray-900 dark:text-white">7+ Years</p>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-gray-400"
            >
                <ArrowDown size={24} />
            </motion.div>
        </section>
    );
};

export default Hero;
