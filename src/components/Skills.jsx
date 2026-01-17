import React from 'react';
import { motion } from 'framer-motion';
import { FaReact, FaJs, FaNodeJs, FaGitAlt, FaFigma, FaDocker, FaDatabase } from 'react-icons/fa';
import { SiTypescript, SiTailwindcss, SiMongodb, SiRedux, SiNextdotjs, SiExpress, SiPostman } from 'react-icons/si';

const Skills = () => {
    const categories = [
        {
            name: "Frontend Development",
            description: "Building responsive and interactive UIs.",
            skills: [
                { name: "React", icon: <FaReact className="text-blue-400" />, level: "Advanced" },
                { name: "TypeScript", icon: <SiTypescript className="text-blue-600" />, level: "Advanced" },
                { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" />, level: "Advanced" },
                { name: "Next.js", icon: <SiNextdotjs className="text-white" />, level: "Intermediate" },
                { name: "Redux", icon: <SiRedux className="text-purple-500" />, level: "Intermediate" },
                { name: "JavaScript (ES6+)", icon: <FaJs className="text-yellow-400" />, level: "Advanced" },
            ]
        },
        {
            name: "Backend & Database",
            description: "Creating robust server-side logic and managing data.",
            skills: [
                { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: "Intermediate" },
                { name: "Express.js", icon: <SiExpress className="text-white" />, level: "Intermediate" },
                { name: "MongoDB", icon: <SiMongodb className="text-green-400" />, level: "Intermediate" },
                { name: "SQL", icon: <FaDatabase className="text-blue-300" />, level: "Basic" },
            ]
        },
        {
            name: "Tools & DevOps",
            description: "Streamlining workflow and deployment.",
            skills: [
                { name: "Git", icon: <FaGitAlt className="text-orange-500" />, level: "Advanced" },
                { name: "Figma", icon: <FaFigma className="text-pink-500" />, level: "Intermediate" },
                { name: "Postman", icon: <SiPostman className="text-orange-400" />, level: "Intermediate" },
                { name: "Docker", icon: <FaDocker className="text-blue-500" />, level: "Basic" },
            ]
        }
    ];

    return (
        <section id="skills" className="section bg-black/30 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-2 block">Excellence</span>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        My <span className="text-white">Skills</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        A comprehensive overview of my technical expertise and the tools I use to bring ideas to life.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:border-primary/30 transition-colors group h-full"
                        >
                            <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">{category.name}</h3>
                            <p className="text-gray-400 mb-8 text-sm">{category.description}</p>

                            <div className="space-y-4">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="flex items-center gap-4">
                                        <div className="text-2xl w-8 flex justify-center">{skill.icon}</div>
                                        <div className="flex-1">
                                            <div className="flex justify-between mb-1">
                                                <span className="font-medium text-gray-200">{skill.name}</span>
                                                <span className="text-xs text-gray-500">{skill.level}</span>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-1.5">
                                                <div
                                                    className="bg-gradient-to-r from-primary to-accent h-1.5 rounded-full"
                                                    style={{ width: skill.level === 'Advanced' ? '90%' : skill.level === 'Intermediate' ? '70%' : '40%' }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
