import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
    const projects = [
        {
            title: "E-Commerce Dashboard",
            description: "A comprehensive dashboard for managing products, orders, and analytics.",
            tech: ["React", "Tailwind", "Chart.js"],
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
            links: { demo: "#", code: "#" }
        },
        {
            title: "Social Media App",
            description: "Real-time social platform with messaging and post sharing features.",
            tech: ["MERN Stack", "Socket.io"],
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2574&auto=format&fit=crop",
            links: { demo: "#", code: "#" }
        },
        {
            title: "Portfolio V1",
            description: "My first portfolio website showcasing early work.",
            tech: ["HTML", "CSS", "JS"],
            image: "https://images.unsplash.com/photo-1545665277-59374f9d868a?q=80&w=2544&auto=format&fit=crop",
            links: { demo: "#", code: "#" }
        }
    ];

    return (
        <section id="projects" className="section bg-black/20">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold mb-12 text-center"
                >
                    Featured <span className="text-secondary">Projects</span>
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="glass-card group overflow-hidden relative"
                        >
                            <div className="h-48 mb-6 overflow-hidden rounded-lg">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                />
                            </div>

                            <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
                            <p className="text-gray-400 mb-4">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tech.map((t) => (
                                    <span key={t} className="px-3 py-1 bg-white/5 rounded-full text-xs text-primary border border-primary/20">
                                        {t}
                                    </span>
                                ))}
                            </div>

                            <div className="flex gap-4">
                                <a href={project.links.code} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"><FaGithub /> Code</a>
                                <a href={project.links.demo} className="flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"><FaExternalLinkAlt /> Live Demo</a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
