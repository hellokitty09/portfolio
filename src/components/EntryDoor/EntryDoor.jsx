import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hyperspeed from '../Hyperspeed/Hyperspeed';
import { useAudio } from '../../context/AudioContext';
import './EntryDoor.css';

const EntryDoor = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [entering, setEntering] = useState(false);
  
  const { unlockAudio, isUnlocked } = useAudio();

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 15) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setLoadingComplete(true), 400);
      }
      setProgress(current);
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    setEntering(true);
    if (!isUnlocked) {
      unlockAudio();
    }
    const lightsContainer = document.getElementById('lights');
    if (lightsContainer) {
      const event = new MouseEvent('mousedown', {
        view: window,
        bubbles: true,
        cancelable: true
      });
      lightsContainer.dispatchEvent(event);
    }
    
    setTimeout(() => {
      onComplete('dark');
    }, 1500);
  };

  return (
    <motion.div 
      className="loader-container"
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
    >
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
        <Hyperspeed />
      </div>
      
      <div className="loader-content" style={{ zIndex: 1, position: 'relative', mixBlendMode: 'difference' }}>
        <AnimatePresence mode="wait">
          {!loadingComplete ? (
            <motion.div 
              key="loader-progress"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
            >
              <div className="loader-text">
                <span className="loader-brand">RANVEER MASKE</span>
                <span className="loader-percentage">{progress}%</span>
              </div>
              <div className="loader-bar-container" style={{ background: 'rgba(255, 255, 255, 0.1)' }}>
                <motion.div 
                  className="loader-bar"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear", duration: 0.15 }}
                  style={{ background: '#fff' }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="loader-enter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="enter-action-container"
            >
               <button 
                 className={`enter-button ${entering ? 'entering' : ''}`}
                 onClick={handleEnter}
               >
                 {entering ? 'WARP SPEED' : 'CLICK TO ENTER'}
               </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default EntryDoor;
