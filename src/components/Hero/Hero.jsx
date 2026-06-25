import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import Amplifier from '../Amplifier/Amplifier';
import DJMixer from '../DJMixer/DJMixer';
import DiskPlayer from '../DiskPlayer/DiskPlayer';
import './Hero.css';

export default function Hero() {
  const { playHoverSound, isUnlocked, unlockAudio } = useAudio();
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section className="hero-section" id="hero" ref={containerRef}>
      
      <Amplifier />
      <motion.div 
        className="hero-content"
        style={{ y: y1, opacity }}
      >
        <div className="top-bar">
          <p className="mono-text">Ranveer Maske</p>
          <p className="mono-text">Index [01]</p>
        </div>

        <div className="main-title-container">
          <motion.h1 
            className="massive-title"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Ranveer<br/>Maske.
          </motion.h1>
          
          <motion.div 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <p>Full-Stack Development,</p>
            <p>AI/Machine Learning, and</p>
            <p>Blockchain & Web3 architectures.</p>
          </motion.div>
        </div>

        <DiskPlayer />

        <DJMixer />
      </motion.div>
      
      {/* Background visual element */}
      <motion.div 
        className="abstract-shape"
        style={{ y: y2 }}
      />
    </section>
  );
}
