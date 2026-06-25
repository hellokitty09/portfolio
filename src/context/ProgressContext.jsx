import React, { createContext, useContext, useState, useEffect } from 'react';

const ProgressContext = createContext();

export const ProgressProvider = ({ children }) => {
  const [explored, setExplored] = useState(new Set());
  const [stars, setStars] = useState([]);
  
  const totalSections = 6; // map, cottage, workshop, quest, summit, postoffice
  const totalStars = 7;

  useEffect(() => {
    // Load from local storage
    const savedProgress = localStorage.getItem('storyProgress');
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress);
        setExplored(new Set(parsed.explored));
        setStars(parsed.stars);
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  useEffect(() => {
    // Save to local storage
    localStorage.setItem('storyProgress', JSON.stringify({
      explored: Array.from(explored),
      stars
    }));
  }, [explored, stars]);

  const markExplored = (sectionId) => {
    setExplored(prev => {
      const newSet = new Set(prev);
      newSet.add(sectionId);
      return newSet;
    });
  };

  const collectStar = (starId) => {
    if (!stars.includes(starId)) {
      setStars(prev => [...prev, starId]);
    }
  };

  const progress = Math.round((explored.size / totalSections) * 100) || 0;

  return (
    <ProgressContext.Provider value={{ explored, markExplored, stars, collectStar, progress, totalStars }}>
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => useContext(ProgressContext);
