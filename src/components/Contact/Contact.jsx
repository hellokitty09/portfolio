import React from 'react';
import { motion } from 'framer-motion';
import { useAudio } from '../../context/AudioContext';
import './Contact.css';

export default function Contact() {
  const { playHoverSound } = useAudio();

  return (
    <section className="contact-section" id="contact" style={{ position: 'relative' }}>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div 
          className="contact-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ mixBlendMode: 'difference' }}
        >
          <div className="contact-header">
            <h2 className="massive-title">Say Hello.</h2>
            <p className="mono-text text-muted" style={{ mixBlendMode: 'normal' }}>Currently available for select projects.</p>
          </div>

          <div className="contact-links">
            {['Email', 'Twitter', 'LinkedIn', 'GitHub'].map((link, i) => (
              <motion.a 
                href="#" 
                key={link}
                className="contact-link"
                onMouseEnter={playHoverSound}
                whileHover={{ x: 10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="mono-text">0{i + 1}</span>
                <span className="link-text">{link}</span>
                <span className="arrow">↗</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
      
      <div className="footer-credits" style={{ position: 'relative', zIndex: 1, mixBlendMode: 'difference' }}>
        <p className="mono-text text-muted" style={{ mixBlendMode: 'normal' }}>© 2026 Ranveer Maske. Inspired by midlife.engineering.</p>
      </div>
    </section>
  );
}
