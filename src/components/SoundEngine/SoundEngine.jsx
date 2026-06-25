import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import './SoundEngine.css';

export default function SoundEngine() {
  const { isUnlocked, isPlaying, togglePlay, nextTrack, prevTrack, currentTrackName, unlockAudio } = useAudio();

  return (
    <AnimatePresence>
      {!isUnlocked ? (
        <motion.div 
          className="audio-unlock-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.button 
            className="unlock-btn"
            onClick={unlockAudio}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ENTER EXPERIENCE
          </motion.button>
          <p className="unlock-hint mono-text">Enable audio for the full experience</p>
        </motion.div>
      ) : (
        <motion.div 
          className="audio-player-ui"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
        >
          <div className="track-info">
            <span className="playing-indicator">
              {isPlaying ? (
                <span className="equalizer">
                  <span className="bar"></span>
                  <span className="bar"></span>
                  <span className="bar"></span>
                </span>
              ) : '⏸'}
            </span>
            <span className="mono-text">{currentTrackName}</span>
          </div>
          <div className="controls">
            <button onClick={prevTrack} className="control-btn">⏮</button>
            <button onClick={togglePlay} className="control-btn play-btn">
              {isPlaying ? 'PAUSE' : 'PLAY'}
            </button>
            <button onClick={nextTrack} className="control-btn">⏭</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
