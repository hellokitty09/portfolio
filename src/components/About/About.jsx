import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import './About.css';

export default function About() {
  const { playHoverSound } = useAudio();

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-image-container"
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img src="/images/HqoHkPp6dpJFdgMqUKIaAXmy7o.jpg" alt="Manifesto Aesthetic" className="about-image" />
          </motion.div>

          <motion.div 
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onMouseEnter={playHoverSound}
          >
            <span className="mono-text text-muted">Manifesto</span>
            <h2>Designing the space between logic and emotion.</h2>
            <p>
              I build robust systems that bridge complex logic and intuitive design. By combining Full-Stack engineering with specialized knowledge in AI and Web3, I create digital experiences that solve real-world problems.
            </p>
            <p>
              Specializing in scalable React applications, autonomous AI agents, and enterprise-grade blockchain infrastructure.
            </p>
            <button className="minimal-btn">Read Full Story</button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
