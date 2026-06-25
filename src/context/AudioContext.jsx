import React, { createContext, useContext, useState, useEffect } from 'react';
import { Howl, Howler } from 'howler';

const AudioContext = createContext();

export function AudioProvider({ children }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);

  // List of tracks (will load from public/music)
  const tracks = [
    { title: "Last", file: "/music/track3.mp3" },
    { title: "Track 1", file: "/music/track1.m4a" },
    { title: "Track 2", file: "/music/track2.m4a" }
  ];

  const [sound, setSound] = useState(null);
  const [analyser, setAnalyser] = useState(null);

  // Initialize Howler sound object when track changes
  useEffect(() => {
    if (sound) {
      sound.unload();
    }
    
    const newSound = new Howl({
      src: [tracks[currentTrackIndex].file],
      html5: true, // Force HTML5 Audio to allow large files and avoid CORS issues
      volume: 0.5,
      onend: () => {
        // Auto play next track
        nextTrack();
      }
    });
    
    setSound(newSound);

    if (isPlaying && isUnlocked) {
      newSound.play();
    }

    return () => newSound.unload();
  }, [currentTrackIndex]);

  const unlockAudio = () => {
    setIsUnlocked(true);
    setIsPlaying(true);
    
    // Set up global Howler analyser if not already done
    if (Howler.ctx && !analyser) {
      const audioCtx = Howler.ctx;
      const newAnalyser = audioCtx.createAnalyser();
      newAnalyser.fftSize = 2048;
      Howler.masterGain.connect(newAnalyser);
      setAnalyser(newAnalyser);
    }
    
    // Ensure AudioContext is resumed (browsers require this on user gesture)
    if (Howler.ctx && Howler.ctx.state === 'suspended') {
      Howler.ctx.resume();
    }

    if (sound && !sound.playing()) {
      sound.play();
    }
  };

  const togglePlay = () => {
    if (!isUnlocked) return;
    
    if (isPlaying) {
      sound.pause();
    } else {
      sound.play();
    }
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
    setIsPlaying(true);
  };

  const playHoverSound = () => {
    if (!isUnlocked) return;
  };

  const [volume, setVolumeState] = useState(0.5);
  const [rate, setRateState] = useState(1.0);

  const setVolume = (val) => {
    setVolumeState(val);
    if (sound) {
      sound.volume(val);
    }
  };

  const setRate = (val) => {
    setRateState(val);
    if (sound) {
      sound.rate(val);
    }
  };

  return (
    <AudioContext.Provider value={{ 
      isPlaying, 
      isUnlocked, 
      unlockAudio, 
      togglePlay, 
      nextTrack, 
      prevTrack, 
      currentTrackName: tracks[currentTrackIndex].title,
      playHoverSound,
      analyser,
      volume,
      setVolume,
      rate,
      setRate
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
