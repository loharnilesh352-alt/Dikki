import React from 'react';
import { FaHeart, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="py-8 border-t border-white/10 bg-black/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-gray-400 flex items-center gap-2">
                    © 2025 Dikshika Lohar. Made with <FaHeart className="text-red-500 animate-pulse" />
                </p>

                <div className="flex items-center gap-6">
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><FaGithub /></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><FaLinkedin /></a>
                    <a href="#" className="text-gray-400 hover:text-white transition-colors text-xl"><FaTwitter /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
