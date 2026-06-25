import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import './DiskPlayer.css';

export default function DiskPlayer() {
  const { isPlaying, isUnlocked, unlockAudio, togglePlay, currentTrackName } = useAudio();

  const handleClick = () => {
    if (!isUnlocked) {
      unlockAudio();
    } else {
      togglePlay();
    }
  };

  return (
    <motion.div 
      className="disk-player-container"
      onClick={handleClick}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 1 }}
    >
      <div className={`disk-wrapper ${isPlaying ? 'spinning' : ''}`}>
        <div className="vinyl-grooves"></div>
        <div className="disk-label">
          <div className="disk-center-hole"></div>
        </div>
      </div>

      <div className="track-info" style={{ alignItems: 'flex-start' }}>
        <span className="mono-text track-name">
          {isUnlocked ? currentTrackName : "Audio Locked"}
        </span>
        <span className="mono-text track-status">
          {!isUnlocked ? "CLICK TO UNLOCK" : isPlaying ? "PLAYING" : "PAUSED"}
        </span>
      </div>
    </motion.div>
  );
}
