import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
        title: 'E-Commerce Dashboard',
        description: 'BRIMOLA is an application for ordering 3kg LPG from local distributors to Pertamina agents quickly and easily.',
        tags: ['Swift', 'UIKit', 'MVC'],
        image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/f2/6c/3b/f26c3bdf-99e0-55cb-b1c8-ed92fb831036/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/400x400ia-75.webp',
        github: '#',
        demo: 'https://apps.apple.com/id/app/brimola/id1462786205',
    },
    {
        title: 'iNews',
        description: 'iNews.id is a networked news portal consisting of national and regional news sites, and is part of the MNC Group',
        tags: ['Swift', 'UIKit', 'MVVM', 'Sql'],
        image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/1e/12/20/1e1220ee-9361-fb2f-89fb-37e738f4bda0/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/400x400ia-75.webp',
        github: '#',
        demo: 'https://apps.apple.com/id/app/inews-id/id1443548662',
    },
    {
        title: 'Motion Pay',
        description: 'A collaborative task manager with drag-and-drop functionality and team collaboration features.',
        tags: ['Swift', 'UIKit', 'MVVM', 'Firebase'],
        image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/53/32/98/53329800-668b-764b-0efb-1be26b669b7f/AppIcon-0-0-1x_U007emarketing-0-11-0-0-sRGB-85-220.png/400x400ia-75.webp',
        github: '#',
        demo: 'https://apps.apple.com/id/app/motionpay/id1485001093',
    },
    {
        title: 'My Telkomsel',
        description: 'Now its easier and faster to check everything, from credit, info, even validity, on the new MyTelkomsel Dashboard! All in one screen, all done in a snap',
        tags: ['Swift', 'MVVM', 'Firebase'],
        image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/bf/1c/bb/bf1cbb77-1a45-ebdc-38cb-6e39d04bd02e/AppIcon-0-0-1x_U007emarketing-0-8-0-0-85-220.png/400x400ia-75.webp',
        github: '#',
        demo: 'https://apps.apple.com/id/app/mytelkomsel/id651412430',
    },
    {
        title: 'Saldoo',
        description: 'Saldoo by MNS serves as a modern solution to support employees’ financial well-being and help companies create a healthier and more productive work environment. As an Earned Wage Access (EWA) application, Saldoo allows employees to withdraw a portion of their salary before payday.',
        tags: ['Swift', 'SwiftUI', 'MVVM', 'Combine', 'Firebase'],
        image: 'https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8d/99/24/8d9924ca-c2f7-d8c8-354f-ca6461ca842a/Placeholder.mill/400x400bb-75.webp',
        github: '#',
        demo: 'https://apps.apple.com/id/app/saldoo-kendali-finansial-anda/id6751478919',
    },
];

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-white dark:bg-gray-900">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center mb-12"
                >
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        All Projects
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        A collection of iOS applications I’ve built using a combination of Swift, UIKit, SwiftUI, and modern architectural patterns such as MVVM, Combine, and async/await. Below is the list of applications I’ve developed throughout my journey as an iOS developer.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-gray-100 dark:border-gray-700"
                        >
                            <div className="h-48 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                    {project.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 text-xs rounded-full font-medium"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex justify-end">
                                    <a
                                        href={project.demo}
                                        className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                                    >
                                        <ExternalLink size={18} className="mr-2" />
                                        Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
