import React from 'react';
import { motion } from 'framer-motion';
import './ThemeToggle.css';

const ThemeToggle = ({ theme, toggleTheme }) => {
  return (
    <motion.button 
      className="theme-toggle"
      onClick={toggleTheme}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {theme === 'light' ? '🌙' : '☀️'}
    </motion.button>
  );
};

export default ThemeToggle;
