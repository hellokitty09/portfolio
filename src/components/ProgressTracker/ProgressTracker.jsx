import React, { useEffect, useState } from 'react';
import { useProgress } from '../../context/ProgressContext';
import { motion, AnimatePresence } from 'framer-motion';
import './ProgressTracker.css';

const ProgressTracker = () => {
  const { progress, stars, totalStars } = useProgress();
  const [toast, setToast] = useState(null);

  // Simple effect to show a toast when a star is collected
  useEffect(() => {
    if (stars.length > 0) {
      setToast(`You found a star! ⭐ ${stars.length}/${totalStars}`);
      const timer = setTimeout(() => setToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [stars.length, totalStars]);

  return (
    <div className="progress-tracker-container">
      <div className="progress-tracker-bar">
        <motion.div 
          className="progress-tracker-fill" 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <div className="progress-tracker-stats">
        <span>World Explored: {progress}%</span>
        <span>⭐ {stars.length}/{totalStars}</span>
      </div>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-notification"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProgressTracker;
