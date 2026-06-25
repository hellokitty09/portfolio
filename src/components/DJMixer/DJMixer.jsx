import React from 'react';
import { useAudio } from '../../context/AudioContext';
import { motion } from 'framer-motion';
import './DJMixer.css';

export default function DJMixer() {
  const { volume, setVolume, rate, setRate, isUnlocked } = useAudio();

  if (!isUnlocked) return null;

  return (
    <motion.div 
      className="dj-mixer"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* The big 3D mixer visual */}
      <div className="mixer-visual-container">
        <img src="/3d-mixer.gif" alt="3D Audio Mixer" className="mixer-3d-visual" />
      </div>
    </motion.div>
  );
}
