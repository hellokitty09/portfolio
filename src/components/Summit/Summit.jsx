import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);
import { useProgress } from '../../context/ProgressContext';
import './Summit.css';

const achievements = [
  { id: 1, text: 'First Line of Code', height: '10%' },
  { id: 2, text: 'Open Source Contributor', height: '30%' },
  { id: 3, text: 'Hackathon Winner', height: '55%' },
  { id: 4, text: 'Full-Stack Mastery', height: '80%' },
  { id: 5, text: 'Building the Future', height: '95%' }
];

const Summit = () => {
  const containerRef = useRef(null);
  const climberRef = useRef(null);
  const { markExplored, collectStar } = useProgress();

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top center',
        onEnter: () => markExplored('summit')
      });

      gsap.to(climberRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (self.progress > 0.95) {
              collectStar('summit_climber');
              gsap.to('.summit-sun', { scale: 1.5, opacity: 1, duration: 1 });
            }
          }
        },
        bottom: '95%',
        ease: 'none'
      });

      // Animate flags
      gsap.utils.toArray('.achievement-flag').forEach((flag, i) => {
        gsap.from(flag, {
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top+=${i * 20}% center`,
            toggleActions: 'play none none reverse'
          },
          scale: 0,
          opacity: 0,
          duration: 0.5,
          ease: 'back.out(2)'
        });
      });

    }, containerRef);
    return () => ctx.revert();
  }, [markExplored]);

  return (
    <div className="story-section summit-container" ref={containerRef}>
      <div className="section-header">
        <span className="chapter-number">Chapter 4</span>
        <h2 className="chapter-title">The Summit</h2>
        <p className="chapter-narration">
          The climb was steep, but every step brought a new triumph...
        </p>
      </div>

      <div className="mountain-scene">
        <div className="summit-sun"></div>
        <div className="mountain-base"></div>
        <div className="mountain-peak"></div>

        {achievements.map((ach) => (
          <div 
            key={ach.id} 
            className="achievement-flag"
            style={{ bottom: ach.height, left: `${30 + Math.random() * 40}%` }}
          >
            <div className="flag-pole"></div>
            <div className="flag-fabric">🚩</div>
            <div className="flag-text">{ach.text}</div>
          </div>
        ))}

        <div className="climber" ref={climberRef}>🧗</div>
      </div>
    </div>
  );
};

export default Summit;
