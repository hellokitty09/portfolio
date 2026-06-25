import React, { useRef } from 'react';
import { useAudio } from '../../context/AudioContext';
import FlowingMenu from '../FlowingMenu/FlowingMenu';
import './Projects.css';

const projectsData = [
  {
    link: '/projects/boooks',
    text: 'Boooks',
    image: '/images/CSjoUFbaIfrDgGcaO3QYDw3Q.jpg' // Using existing image for now
  },
  {
    link: '/projects/synthcity-protocol',
    text: 'SynthCity Protocol',
    image: '/images/pVkIzXwfVUeaGFFY4CaQBJJdXhE.jpg'
  },
  {
    link: '/projects/fablo',
    text: 'Fablo',
    image: '/images/JdPRGxsKfvLQO5cVLhnfWnz9As.jpg'
  },
  {
    link: '/projects/crop-detection',
    text: 'Crop-Detection',
    image: '/images/HqoHkPp6dpJFdgMqUKIaAXmy7o.jpg'
  }
];

export default function Projects() {
  const { playHoverSound } = useAudio();
  const containerRef = useRef(null);

  return (
    <section className="projects-section" id="projects" ref={containerRef}>
      <div className="container" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <div className="section-header">
          <h2 className="mono-text">Index [03] — Selected Works</h2>
        </div>

        <div className="projects-list-container" style={{ height: '500px', position: 'relative', marginTop: '2rem' }} onMouseEnter={playHoverSound}>
          <FlowingMenu 
            items={projectsData} 
            speed={15} 
            textColor="var(--text-color)" 
            bgColor="transparent" 
            marqueeBgColor="var(--accent-color)" 
            marqueeTextColor="#000" 
            borderColor="rgba(128, 128, 128, 0.2)" 
          />
        </div>
      </div>
    </section>
  );
}
