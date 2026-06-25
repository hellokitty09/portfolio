import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './FoxCompanion.css';

const FoxCompanion = ({ currentSection }) => {
  const [state, setState] = useState('idle'); // idle, sleeping, excited, talking
  const [message, setMessage] = useState('');

  // Messages per section
  const sectionMessages = {
    'map': 'Where to next?',
    'cottage': 'This is where it all started!',
    'workshop': 'So many tools to forge with!',
    'quests': 'Look at all these adventures!',
    'summit': 'We climbed so high!',
    'postoffice': 'Send a letter, they reply fast!'
  };

  useEffect(() => {
    // Idle timer for sleeping
    let sleepTimer;
    
    const resetTimer = () => {
      setState('idle');
      setMessage('');
      clearTimeout(sleepTimer);
      sleepTimer = setTimeout(() => {
        setState('sleeping');
        setMessage('Zzz... wake me if you need me...');
      }, 15000); // 15 seconds of inactivity = sleep
    };

    window.addEventListener('mousemove', resetTimer);
    window.addEventListener('scroll', resetTimer);
    window.addEventListener('click', resetTimer);
    resetTimer();

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('scroll', resetTimer);
      window.removeEventListener('click', resetTimer);
      clearTimeout(sleepTimer);
    };
  }, []);

  useEffect(() => {
    if (currentSection && sectionMessages[currentSection]) {
      setState('excited');
      setMessage(sectionMessages[currentSection]);
      const timer = setTimeout(() => {
        setState('idle');
        setMessage('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [currentSection]);

  return (
    <div className={`fox-container state-${state}`}>
      <AnimatePresence>
        {message && (
          <motion.div 
            className="fox-speech-bubble"
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', bounce: 0.5 }}
          >
            {message}
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div 
        className="fox-character"
        animate={{
          y: state === 'idle' || state === 'talking' ? [0, -5, 0] : 0,
          scale: state === 'excited' ? [1, 1.1, 1] : 1
        }}
        transition={{
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" },
          scale: { duration: 0.3 }
        }}
      >
        <div className="fox-head">
          <div className="fox-ear left"></div>
          <div className="fox-ear right"></div>
          <div className="fox-face">
            <div className={`fox-eye left ${state === 'sleeping' ? 'sleeping' : ''}`}></div>
            <div className={`fox-eye right ${state === 'sleeping' ? 'sleeping' : ''}`}></div>
            <div className="fox-nose"></div>
          </div>
        </div>
        <div className="fox-body">
          <div className="fox-belly"></div>
          <div className="fox-tail">
            <div className="fox-tail-tip"></div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default FoxCompanion;
