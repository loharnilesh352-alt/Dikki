import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaDownload } from 'react-icons/fa';
import professional from '../assets/professional.jpeg';

const Hero = () => {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
                <div className="absolute top-20 left-20 w-72 h-72 bg-primary/30 rounded-full blur-[100px] animate-pulse"></div>
                <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse"></div>
            </div>

            <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-4 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center md:text-left"
                >
                    <h2 className="text-xl md:text-2xl text-accent font-medium mb-4">Hello, I'm</h2>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                        <span className="bg-gradient-to-r from-white via-white to-gray-400 bg-clip-text text-transparent">
                            Dikshika Lohar
                        </span>
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto md:mx-0 mb-10 leading-relaxed">
                        A creative developer building immersive web experiences with modern technologies and a passion for design.
                    </p>

                    <div className="flex flex-col md:flex-row items-center md:justify-start justify-center gap-4">
                        <a
                            href="#contact"
                            className="px-8 py-3 bg-gradient-to-r from-primary to-accent rounded-full text-white font-medium hover:scale-105 transition-transform flex items-center gap-2 shadow-lg shadow-primary/25"
                        >
                            Let's Talk <FaArrowRight />
                        </a>
                        <a
                            href="/Dikshika_Resume.pdf"
                            download="Dikshika_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-3 bg-white/5 border border-white/10 rounded-full text-white font-medium hover:bg-white/10 transition-colors flex items-center gap-2"
                        >
                            Resume <FaDownload />
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex justify-center md:justify-center"
                >
                    <div className="relative w-72 h-72 md:w-96 md:h-96 group">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                        <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white/10 shadow-2xl">
                            <img
                                src={professional}
                                alt="Dikshika Lohar"
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>

                        {/* Floating badges */}
                        <div className="absolute -top-4 -right-4 p-4 bg-black/50 backdrop-blur-md rounded-xl border border-white/10 animate-bounce delay-100">
                            <span className="text-2xl">👩‍💻</span>
                        </div>
                        <div className="absolute bottom-8 -left-8 p-4 bg-black/50 backdrop-blur-md rounded-xl border border-white/10 animate-pulse delay-700">
                            <span className="text-accent font-bold">Creative</span>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
            >
                <div className="w-6 h-10 border-2 border-gray-500 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-gray-500 rounded-full animate-scroll"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
