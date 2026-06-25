import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import './Skills.css';

const skills = [
  { id: '01', name: 'Frontend Architecture', detail: 'React, Framer Motion, UI/UX' },
  { id: '02', name: 'Backend Systems', detail: 'Node.js, Python, PostgreSQL' },
  { id: '03', name: 'Artificial Intelligence', detail: 'Machine Learning, Computer Vision' },
  { id: '04', name: 'Blockchain & Web3', detail: 'Solidity, Hyperledger Fabric/Cacti' },
  { id: '05', name: 'DevOps & Tooling', detail: 'Docker, CI/CD, Scripting' },
  { id: '06', name: 'Open Source', detail: 'Git, Community Collaboration' }
];

export default function Skills() {
  const { playHoverSound } = useAudio();

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <div className="section-header">
          <h2 className="mono-text">Index [02] — Capabilities</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.id}
              className="skill-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              onMouseEnter={playHoverSound}
              whileHover={{ scale: 0.98 }}
            >
              <div className="skill-card-top">
                <span className="mono-text text-muted">{skill.id}</span>
              </div>
              <div className="skill-card-bottom">
                <h3>{skill.name}</h3>
                <p className="mono-text text-muted">{skill.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
