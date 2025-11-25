import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="py-20 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col md:flex-row items-center gap-12"
                >
                    <div className="md:w-1/2">
                        <img
                            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Workspace"
                            className="rounded-lg shadow-xl"
                        />
                    </div>

                    <div className="md:w-1/2">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                            About Me
                        </h2>
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed indent-8">
                            I am Edo Oktarifa, a professional iOS Developer with over 7 years of experience in designing, developing, and publishing high-quality mobile applications. Skilled in Swift and SwiftUI, I have hands-on expertise in building scalable apps, integrating in-app purchases, and ensuring seamless App Store deployment.
                        </p>
                        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed indent-8">
                            I have successfully contributed to major projects such as BRIMOLA (BRI), RMT (Mandiri), iNews (MNC), SPINT (MNC), and MyTelkomsel (Telkomsel).
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-xl">7+</h3>
                                <p className="text-gray-500 dark:text-gray-400">Years Experience</p>
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 dark:text-white text-xl">6+</h3>
                                <p className="text-gray-500 dark:text-gray-400">Projects Completed</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
