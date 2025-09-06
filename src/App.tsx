import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import Rocket from './components/Rocket';
import LevelEnvironment from './components/LevelEnvironment';
import TransactionCounter from './components/TransactionCounter';
import CompletionPopup from './components/CompletionPopup';
import { getLevelData, getCurrentLevel } from './utils/levelSystem';
import './App.css';

// Rocket settings interface - modify these values to change rocket behavior
interface RocketSettings {
  speed: number; // Animation speed in seconds (lower = faster)
  movementIntensity: number; // How much the rocket bounces (pixels)
  rotationAngle: number; // Base rotation angle in degrees
  direction: 'up' | 'diagonal-up-right' | 'diagonal-up-left' | 'horizontal-right' | 'horizontal-left'; // Movement direction
  animationStyle: 'smooth' | 'bouncy' | 'zigzag' | 'gentle' | 'aggressive'; // Animation type
  scale: number; // Rocket size multiplier
  trailEffect: boolean; // Show engine trail effect
  rotationSpeed: number; // Rotation speed in degrees
  levelCompletionTime: number; // Base time for level 6 completion (seconds)
  autoProgressSpeed: number; // Auto progression speed multiplier
  rocketSize: number; // Rocket size multiplier (separate from scale)
}

// Background poop assets with different animations - positioned to avoid rocket path
const PoopAssets: React.FC = () => {
  const safePositions = React.useMemo(() => {
    const positions = [];
    // Safe zones that don't interfere with rocket movement
    const safeZones = [
      { top: { min: 5, max: 20 }, left: { min: 5, max: 25 } },
      { top: { min: 5, max: 25 }, right: { min: 5, max: 20 } },
      { bottom: { min: 15, max: 35 }, left: { min: 5, max: 30 } },
      { bottom: { min: 10, max: 25 }, right: { min: 5, max: 25 } },
      { bottom: { min: 5, max: 15 }, left: { min: 40, max: 60 } },
    ];
    
    // Different animation types for variety
    const animationTypes = ['float', 'bounce', 'spin', 'wiggle', 'pulse'];
    const sizes = [0.8, 1.0, 1.2, 0.9, 1.1];
    const opacities = [0.6, 0.8, 0.7, 0.9, 0.5];
    
    for (let i = 0; i < 5; i++) {
      const zone = safeZones[i];
      const position: any = {};
      
      if (zone.top) {
        position.top = `${Math.random() * (zone.top.max - zone.top.min) + zone.top.min}%`;
      }
      if (zone.bottom) {
        position.bottom = `${Math.random() * (zone.bottom.max - zone.bottom.min) + zone.bottom.min}%`;
      }
      if (zone.left) {
        position.left = `${Math.random() * (zone.left.max - zone.left.min) + zone.left.min}%`;
      }
      if (zone.right) {
        position.right = `${Math.random() * (zone.right.max - zone.right.min) + zone.right.min}%`;
      }
      
      // Add variety to each poop asset
      position.animationDelay = `${Math.random() * 5}s`;
      position.animationDuration = `${4 + Math.random() * 4}s`;
      position.animationType = animationTypes[i];
      position.scale = sizes[i];
      position.opacity = opacities[i];
      position.rotation = Math.random() * 360; // Random starting rotation
      positions.push(position);
    }
    return positions;
  }, []);
  
  return (
    <div className="poop-assets">
      {safePositions.map((position, index) => (
        <img
          key={index}
          src="/poop.svg"
          className={`poop poop-${position.animationType}`}
          style={{
            ...position,
            transform: `scale(${position.scale}) rotate(${position.rotation}deg)`,
            opacity: position.opacity,
          }}
          alt=""
        />
      ))}
    </div>
  );
};

// Global rocket settings - modify these to change rocket behavior
const ROCKET_SETTINGS: RocketSettings = {
  speed: 2.0, // Animation speed (lower = faster)
  movementIntensity: 7, // Bounce intensity in pixels
  rotationAngle: 0, // Base rotation angle
  direction: 'diagonal-up-right', // Movement direction
  animationStyle: 'gentle', // Animation type
  scale: 1.2, // Size multiplier
  trailEffect: false, // Engine trail effect
  rotationSpeed: 7, // Rotation speed in degrees
  levelCompletionTime: 25.0, // Base time for level 6 (seconds)
  autoProgressSpeed: 1.0, // Auto progression speed
  rocketSize: 2.5 // Rocket size multiplier
};

// Calculate completion time based on level (proportional scaling)
const calculateLevelCompletionTime = (level: number): number => {
  const baseTime = ROCKET_SETTINGS.levelCompletionTime; // 25 seconds for level 6
  return (baseTime * level) / 6; // Scale proportionally
};

// Confetti celebration effect with multiple colors
const triggerConfetti = () => {
    // Launch confetti from multiple angles
    const duration = 2000;
    const end = Date.now() + duration;

    const colors = [
      '#ff6b6b', '#ffd93d', '#6bcf7f', '#4ecdc4', '#44a08d', // Original colors
      '#ff4757', '#ff3838', '#ff6348', '#ff9f43', '#feca57', // Reds and oranges
      '#48dbfb', '#0abde3', '#006ba6', '#8395a7', '#575fcf', // Blues
      '#ff9ff3', '#f368e0', '#be2edd', '#6c5ce7', '#a29bfe', // Purples and pinks
      '#26de81', '#2dd36f', '#20bf6b', '#0fb9b1', '#45aaf2', // Greens and teals
      '#fd79a8', '#fdcb6e', '#e17055', '#fab1a0', '#e84393', // Warm colors
      '#74b9ff', '#0984e3', '#00b894', '#00cec9', '#6c5ce7', // Cool colors
      '#a29bfe', '#fd79a8', '#fdcb6e', '#55a3ff', '#26de81'  // Mixed vibrant
    ];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  };

function App() {
  const [progress, setProgress] = useState(1);
  const [isTransitioning] = useState(false);
  const [inputValue, setInputValue] = useState('');
  // Manual mode only - no auto mode needed
  const [isAutoProgressing, setIsAutoProgressing] = useState(false);
  const [targetProgress, setTargetProgress] = useState(1);
  const [environmentOption] = useState('A');
  // customAssets removed - not needed without control panel
  const [savedEnvironments, setSavedEnvironments] = useState<{ [key: number]: string }>({
    1: 'D', // Coastal
    2: 'A', // Earth View  
    3: 'D', // Empty Space
    4: 'A', // Moon Craters
    5: 'C', // Moon City
    6: 'C'  // Wormhole
  });
  // Using constant rocket settings - no state needed
  const [showCompletionPopup, setShowCompletionPopup] = useState(false);
  const [txCount, setTxCount] = useState(1);
  const [isRocketVisible, setIsRocketVisible] = useState(true);

  // Load saved environments from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('savedEnvironments');
    if (saved) {
      try {
        setSavedEnvironments(JSON.parse(saved));
      } catch (error) {
        console.warn('Failed to load saved environments');
      }
    }
  }, []);

  // Update transaction counter only when user manually progresses
  useEffect(() => {
    if (isAutoProgressing) {
      const txProgress = Math.floor(progress); // Transaction count matches progress (1-10000)
      if (txProgress !== txCount) {
        setTxCount(txProgress);
      }
    }
  }, [progress, txCount, isAutoProgressing]);

  // Removed auto progression - only manual progression when user clicks Go

  // Auto progression to target level with customizable timing
  useEffect(() => {
    if (!isAutoProgressing) return;

    // Calculate dynamic level completion time based on target level
    const targetLevel = Math.min(6, Math.ceil(targetProgress / 1666));
    const levelCompletionTime = calculateLevelCompletionTime(targetLevel);
    const duration = levelCompletionTime * 1000; // Convert to milliseconds
    const startProgress = 1;
    const progressDiff = targetProgress - startProgress;
    const startTime = Date.now();

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progressRatio = Math.min(elapsed / duration, 1);
      
      // Use easing function for smooth animation
      const easedProgress = 1 - Math.pow(1 - progressRatio, 3); // Ease out cubic
      const currentProgress = startProgress + (progressDiff * easedProgress);
      
      setProgress(currentProgress);
      
      if (progressRatio >= 1) {
        // Ensure final progress and transaction count are exactly the target
        setProgress(targetProgress);
        setTxCount(targetProgress);
        
        setIsAutoProgressing(false);
        setInputValue(''); // Clear input after completion
        clearInterval(interval);
        
        // Trigger confetti celebration
        triggerConfetti();
        
        // Hide rocket and show completion popup after a short delay
        setTimeout(() => {
          setIsRocketVisible(false);
          setShowCompletionPopup(true);
        }, 600); // 0.6 second delay for faster but smooth transition
      }
    }, 16); // ~60fps

    return () => clearInterval(interval);
  }, [isAutoProgressing, targetProgress]);

  // Simple input and go functionality
  const handleInputChange = (value: string) => {
    setInputValue(value);
  };

  const handleGoClick = () => {
    const num = parseInt(inputValue);
    if (!isNaN(num) && num >= 1 && num <= 10000) {
      const targetLevel = Math.min(6, Math.ceil(num / 1666));
      const estimatedTime = calculateLevelCompletionTime(targetLevel);
      
      setTargetProgress(num);
      setIsAutoProgressing(true);
      
      // Optional: Show estimated time to user
      console.log(`🚀 Traveling to level ${targetLevel} (progress ${num}) - Estimated time: ${Math.floor(estimatedTime)}s`);
    } else {
      alert('Please enter a number between 1 and 10000');
    }
  };

  // Toggle function removed - always in auto mode

  // Level change function removed - auto progression only

  // Completion popup handlers
  const handleShare = () => {
    const shareText = `🚀 I just completed a rocket journey through ${txCount.toLocaleString()} transactions! Check out this amazing space adventure!`;
    if (navigator.share) {
      navigator.share({
        title: 'Rocket Journey 2D - Mission Complete!',
        text: shareText,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(shareText + ' ' + window.location.href);
      alert('Results copied to clipboard!');
    }
  };

  const handlePlayAgain = () => {
    setShowCompletionPopup(false);
    setProgress(1); // Reset to level 1
    setTxCount(1);
    setInputValue('');
    setIsRocketVisible(true); // Show rocket again
    setIsAutoProgressing(false); // Ensure auto progression is off
  };

  const handleClosePopup = () => {
    setShowCompletionPopup(false);
    setProgress(1); // Reset to level 1
    setTxCount(1);
    setInputValue('');
    setIsRocketVisible(true); // Show rocket again at level 1
    setIsAutoProgressing(false); // Ensure auto progression is off
  };

  // Calculate current level based on progress (1-10000)
  const currentLevel = getCurrentLevel(progress);
  const levelData = getLevelData(progress);
  const levelProgress = ((progress - 1) % 1666) / 1666 * 100; // Progress within current level
  
  // Use saved environment for current level, fallback to current selection
  const currentEnvironmentOption = savedEnvironments[currentLevel] || environmentOption;


  return (
    <div className="app">
      <div 
        className="background"
        style={{ background: levelData.backgroundColor }}
      >
        <LevelEnvironment
          level={currentLevel}
          progress={levelProgress}
          levelData={levelData}
          environmentOption={currentEnvironmentOption}
        />
        
        {/* Poop Assets */}
        <PoopAssets />
        
        {isRocketVisible && (
          <Rocket 
            level={currentLevel}
            progress={levelProgress}
            levelData={levelData}
            rocketSettings={ROCKET_SETTINGS}
          />
        )}
      </div>


      {/* Level Transition Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div 
            className="transition-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="transition-content"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <h2>Level Complete!</h2>
              <p>Preparing for next stage...</p>
              <div className="loading-spinner" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Simple Level Input Controls */}
      <div className="level-input-controls">
        <div className="input-wrapper">
          <input
            type="number"
            placeholder="Enter level (1-10000)"
            value={inputValue}
            onChange={(e) => handleInputChange(e.target.value)}
            min="1"
            max="10000"
            className="level-input"
            disabled={isAutoProgressing}
          />
          {inputValue && !isNaN(parseInt(inputValue)) && parseInt(inputValue) >= 1 && parseInt(inputValue) <= 10000 && (
            <div className="time-estimate">
              ~{Math.floor(calculateLevelCompletionTime(Math.min(6, Math.ceil(parseInt(inputValue) / 1666))))}s
            </div>
          )}
        </div>
        <button
          onClick={handleGoClick}
          disabled={isAutoProgressing || !inputValue}
          className="go-button"
        >
          Go
        </button>
      </div>
      
      {/* Transaction Counter - only visible when rocket is moving */}
      <TransactionCounter 
        txCount={txCount}
        isVisible={isAutoProgressing && !showCompletionPopup}
      />
      
      {/* Completion Popup */}
      <CompletionPopup
        isVisible={showCompletionPopup}
        txCount={txCount}
        onShare={handleShare}
        onPlayAgain={handlePlayAgain}
        onClose={handleClosePopup}
      />
    </div>
  );
}

export default App;