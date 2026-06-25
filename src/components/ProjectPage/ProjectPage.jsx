import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './ProjectPage.css';

const projectDetails = {
  'boooks': {
    name: 'Boooks',
    description: [
      'Boooks is a premium social reading companion designed with an elegant, editorial aesthetic. Drawing inspiration from the clean, distraction-free environment of Apple Books, it offers users a highly polished interface for tracking, reviewing, and discovering new literature.',
      'Unlike standard reading trackers, Boooks focuses heavily on the UI/UX experience, treating book logging as a curated, high-end journal rather than a simple database. It seamlessly integrates full-stack capabilities to manage user libraries, reading progress, and social interactions in real-time.'
    ],
    github: 'https://github.com/hellokitty09/boooks',
    tags: ['React', 'Node.js', 'UI/UX', 'Full-Stack']
  },
  'synthcity-protocol': {
    name: 'SynthCity Protocol',
    description: [
      'SynthCity is an Autonomous AI Prediction Protocol deployed on the Base Sepolia network. It bridges the gap between advanced artificial intelligence and decentralized finance by utilizing autonomous AI agents to analyze market trends and execute predictions on-chain.',
      'The architecture seamlessly integrates Web3 smart contracts (Solidity) with intelligent prediction models. This allows for a trustless, decentralized environment where AI agents can operate independently, fetching external data and resolving prediction markets without human intervention.'
    ],
    github: 'https://github.com/hellokitty09/synthcity-protocol',
    tags: ['Web3', 'AI', 'Base Sepolia', 'Solidity']
  },
  'fablo': {
    name: 'Fablo',
    description: [
      "Fablo is a powerful CLI utility designed to drastically simplify the generation and deployment of Hyperledger Fabric networks. By abstracting the complex configuration files into a simple, declarative setup, developers can spin up enterprise-grade blockchain networks on Docker in minutes.",
      "It supports advanced configurations including BFT, RAFT, and solo consensus protocols, as well as multiple organizations and channels. Fablo is highly optimized for local development, rapid prototyping, and seamless integration into CI/CD pipelines, making it an essential tool for blockchain engineers."
    ],
    github: 'https://github.com/hellokitty09/fablo',
    tags: ['Hyperledger', 'Docker', 'Blockchain']
  },
  'crop-detection': {
    name: 'Crop Detection',
    description: [
      'This machine learning project leverages advanced computer vision techniques to accurately detect and classify crops and vegetation within complex vegetable garden environments. It was trained on diverse datasets to ensure high accuracy and reliability under varying lighting and environmental conditions.',
      'Built entirely in Python, the underlying models are optimized for both speed and precision. This technology serves as a foundational step towards automated precision agriculture, where AI can assist farmers in monitoring crop health, predicting yields, and managing resources more effectively.'
    ],
    github: 'https://github.com/hellokitty09/crop-detection',
    tags: ['AI/ML', 'Computer Vision', 'Python']
  }
};

export default function ProjectPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    // Scroll to top when loading the page
    window.scrollTo(0, 0);
    setProject(projectDetails[id] || null);
  }, [id]);

  if (!project) {
    return (
      <div className="project-page-container">
        <h1 className="mono-text">Project Not Found</h1>
        <Link to="/" className="back-link mono-text">← Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <motion.div 
      className="project-page-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="project-page-content">
        <nav className="project-nav">
          <Link to="/" className="back-link mono-text">← Back to Portfolio</Link>
        </nav>
        
        <header className="project-header">
          <motion.h1 
            className="project-title"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {project.name}
          </motion.h1>
          <div className="project-tags">
            {project.tags.map((tag, i) => (
              <span key={i} className="project-tag mono-text">{tag}</span>
            ))}
          </div>
        </header>
        
        <div className="project-body">
          <div className="project-description">
            <h2 className="mono-text">Overview</h2>
            {Array.isArray(project.description) ? (
              project.description.map((paragraph, idx) => (
                <p key={idx} style={{ marginBottom: '1.5rem' }}>{paragraph}</p>
              ))
            ) : (
              <p>{project.description}</p>
            )}
          </div>
          
          <div className="project-links">
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link mono-text">
              View on GitHub ↗
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
