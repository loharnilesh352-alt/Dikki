import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaGlobe, FaGraduationCap, FaBriefcase } from 'react-icons/fa';

const About = () => {
    const stats = [
        { label: "Years Experience", value: "2+" },
        { label: "Projects Completed", value: "15+" },
        { label: "Companies Worked", value: "3" },
        { label: "Clients Served", value: "10+" }
    ];

    return (
        <section id="about" className="section relative overflow-hidden">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-2 block">My Journey</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        About <span className="text-primary">Me</span>
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

                    {/* Left Column: Bio & Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl font-bold mb-6 text-white">
                            Based in Mumbai, I'm a <span className="text-primary">Frontend Developer</span> passionate about building accessible web apps.
                        </h3>
                        <p className="text-gray-400 leading-relaxed mb-6 text-lg">
                            My journey started when I customized my first MySpace profile. Since then, I've fallen in love with coding and design. I specialize in building high-performance, responsive web applications using the MERN stack.
                        </p>
                        <p className="text-gray-400 leading-relaxed mb-10 text-lg">
                            When I'm not coding, you can find me exploring new coffee shops, reading sci-fi novels, or contributing to open-source communities.
                        </p>

                        <div className="grid grid-cols-2 lg:grid-cols-2 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="p-4 bg-white/5 border border-white/10 rounded-xl hover:border-primary/30 transition-colors">
                                    <h4 className="text-3xl font-bold text-accent mb-1">{stat.value}</h4>
                                    <p className="text-sm text-gray-400">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right Column: Timeline / Cards */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* Card 1: Education */}
                        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-primary/20 rounded-lg text-primary text-xl group-hover:scale-110 transition-transform">
                                    <FaGraduationCap />
                                </div>
                                <div>
                                    <span className="text-sm text-gray-400">2018 - 2022</span>
                                    <h4 className="text-xl font-bold mt-1 mb-2">Bachelor of Engineering</h4>
                                    <p className="text-gray-400">Computer Science & Engineering</p>
                                    <p className="text-sm text-gray-500 mt-2">University of Mumbai</p>
                                </div>
                            </div>
                        </div>

                        {/* Card 2: Experience */}
                        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors group">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-secondary/20 rounded-lg text-secondary text-xl group-hover:scale-110 transition-transform">
                                    <FaBriefcase />
                                </div>
                                <div>
                                    <span className="text-sm text-gray-400">2023 - Present</span>
                                    <h4 className="text-xl font-bold mt-1 mb-2">Frontend Developer</h4>
                                    <p className="text-gray-400">Building scalable web interfaces for clients.</p>
                                </div>
                            </div>
                        </div>

                        {/* Card 3: Philosophy */}
                        <div className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl">
                            <h4 className="text-lg font-bold mb-2 flex items-center gap-2">
                                <FaGlobe className="text-primary" /> Design Philosophy
                            </h4>
                            <p className="text-gray-400 italic">"Good design is obvious. Great design is transparent."</p>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
