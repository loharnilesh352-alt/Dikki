import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import Khemraj from '../assets/Khemraj.jpeg';

const Home = () => {
    const socialLinks = [
        { icon: <FaGithub />, href: '#', label: 'GitHub' },
        { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/khemraj-vishwakarma-976961354', label: 'LinkedIn' },
        { icon: <FaTwitter />, href: '#', label: 'Twitter' },
        { icon: <FaEnvelope />, href: 'mailto:khemraj@example.com', label: 'Email' },
    ];

    return (
        <section id="home" className="container" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            paddingTop: '80px',
            gap: '4rem',
            flexDirection: window.innerWidth > 968 ? 'row' : 'column-reverse'
        }}>
            {/* Background Ambience */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2]
                }}
                transition={{ duration: 8, repeat: Infinity }}
                style={{ position: 'absolute', top: '10%', left: '0%', width: '500px', height: '500px', background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: -1 }}
            />
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.1, 0.2, 0.1]
                }}
                transition={{ duration: 10, repeat: Infinity, delay: 1 }}
                style={{ position: 'absolute', bottom: '10%', right: '0%', width: '400px', height: '400px', background: 'radial-gradient(circle, hsl(var(--secondary)) 0%, transparent 70%)', filter: 'blur(80px)', zIndex: -1 }}
            />

            {/* Text Content */}
            <div style={{ flex: 1, zIndex: 1, textAlign: window.innerWidth > 968 ? 'left' : 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span style={{
                        fontSize: '1.25rem',
                        letterSpacing: '2px',
                        textTransform: 'uppercase',
                        color: 'hsl(var(--primary))',
                        fontWeight: 600,
                        display: 'block',
                        marginBottom: '1rem'
                    }}>
                        Full Stack Developer
                    </span>

                    <h1 style={{
                        fontSize: 'clamp(3rem, 6vw, 5rem)',
                        fontWeight: 800,
                        lineHeight: 1.1,
                        marginBottom: '1.5rem',
                        fontFamily: 'var(--font-mono)'
                    }}>
                        <span style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', display: 'block', marginBottom: '0.5rem', color: 'hsl(var(--text-primary))' }}>Hello, I'm</span>
                        <span className="text-gradient">Khemraj Vishwakarma</span>
                    </h1>

                    <p style={{
                        fontSize: '1.2rem',
                        color: 'hsl(var(--text-secondary))',
                        maxWidth: '600px',
                        margin: window.innerWidth > 968 ? '0 0 2.5rem 0' : '0 auto 2.5rem',
                        lineHeight: 1.7
                    }}>
                        I craft visually stunning and high-performance web applications.
                        Specializing in the MERN stack, I merge technical expertise with design sensibility to build digital products that matter.
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', justifyContent: window.innerWidth > 968 ? 'flex-start' : 'center', marginBottom: '3rem' }}>
                        <a href="#projects" style={{
                            background: 'hsl(var(--primary))',
                            color: 'white',
                            padding: '1rem 2.5rem',
                            borderRadius: 'var(--radius)',
                            textDecoration: 'none',
                            fontWeight: 600,
                            fontSize: '1.1rem',
                            boxShadow: '0 4px 14px 0 rgba(124, 58, 237, 0.39)',
                            transition: 'transform 0.2s',
                        }}>
                            View Work
                        </a>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {socialLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    aria-label={link.label}
                                    className="glass"
                                    style={{
                                        width: '50px',
                                        height: '50px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '50%',
                                        color: 'hsl(var(--text-primary))',
                                        fontSize: '1.2rem',
                                        transition: 'all 0.3s'
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-3px)';
                                        e.currentTarget.style.background = 'hsl(var(--primary))';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                    }}
                                >
                                    {link.icon}
                                </a>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Image Profile - Modern 3D Card Style */}
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', perspective: '1000px' }}>
                <motion.div
                    initial={{ opacity: 0, rotateY: -20 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    transition={{ duration: 0.8, type: 'spring' }}
                    style={{ position: 'relative' }}
                    whileHover={{ scale: 1.02, rotateY: 5, rotateX: 5 }}
                >
                    {/* Abstract Back decoration */}
                    <div style={{
                        position: 'absolute',
                        top: '-20px',
                        left: '-20px',
                        width: '100%',
                        height: '100%',
                        borderRadius: '2rem',
                        background: 'linear-gradient(135deg, hsl(var(--primary)) 0%, transparent 100%)',
                        opacity: 0.5,
                        zIndex: 0
                    }} />

                    <div style={{
                        position: 'absolute',
                        bottom: '-20px',
                        right: '-20px',
                        width: '100%',
                        height: '100%',
                        borderRadius: '2rem',
                        background: 'linear-gradient(135deg, transparent 0%, hsl(var(--secondary)) 100%)',
                        opacity: 0.5,
                        zIndex: 0
                    }} />

                    {/* Main Image Card */}
                    <div className="glass" style={{
                        position: 'relative',
                        width: '320px',
                        height: '400px', // Detailed rectangular portrait ratio
                        borderRadius: '1.5rem',
                        padding: '10px',
                        background: 'rgba(255, 255, 255, 0.03)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        zIndex: 1,
                        overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                    }}>
                        <img
                            src={Khemraj}
                            alt="Khemraj Vishwakarma"
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                borderRadius: '1rem',
                                filter: 'grayscale(20%) contrast(1.1)',
                                transition: 'filter 0.3s'
                            }}
                            onMouseOver={(e) => e.target.style.filter = 'grayscale(0%) contrast(1.1)'}
                            onMouseOut={(e) => e.target.style.filter = 'grayscale(20%) contrast(1.1)'}
                        />

                        {/* Overlay Gradient */}
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: 0,
                            right: 0,
                            height: '100px',
                            background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                            borderRadius: '0 0 1rem 1rem'
                        }} />
                    </div>

                    {/* Floating Badge */}
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="glass"
                        style={{
                            position: 'absolute',
                            bottom: '30px',
                            right: '-30px',
                            padding: '1rem 1.5rem',
                            borderRadius: '1rem',
                            background: 'rgba(10, 10, 10, 0.8)',
                            zIndex: 2,
                            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <div style={{ width: '10px', height: '10px', background: '#22c55e', borderRadius: '50%' }}></div>
                            <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>Open for work</span>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Home;
