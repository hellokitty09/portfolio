import React, { useRef, useEffect } from 'react';
import { useAudio } from '../../context/AudioContext';
import './Amplifier.css';

export default function Amplifier() {
  const { analyser, isUnlocked } = useAudio();
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!analyser || !isUnlocked || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set up canvas dimensions to match display size for high DPI
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio;
      canvas.height = canvas.offsetHeight * window.devicePixelRatio;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
    };
    
    window.addEventListener('resize', resize);
    resize();

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    let animationId;

    const draw = () => {
      animationId = requestAnimationFrame(draw);

      // Get waveform data
      analyser.getByteTimeDomainData(dataArray);

      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;

      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 4;
      
      // Use the accent color for the amplifier line
      ctx.strokeStyle = 'rgba(255, 97, 26, 0.9)'; // #ff611a
      
      ctx.beginPath();

      const sliceWidth = width * 1.0 / bufferLength;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const v = dataArray[i] / 128.0;
        const y = v * height / 2;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }

        x += sliceWidth;
      }

      ctx.lineTo(width, height / 2);
      ctx.stroke();
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [analyser, isUnlocked]);

  return (
    <div className="amplifier-container">
      <canvas ref={canvasRef} className="amplifier-canvas" />
    </div>
  );
}
