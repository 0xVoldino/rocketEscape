import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import type { LevelData } from '../utils/levelSystem';

// Rocket settings interface - modify these to change rocket behavior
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

interface RocketProps {
  level: number;
  progress: number;
  levelData: LevelData;
  rocketSettings?: RocketSettings;
}

const Rocket: React.FC<RocketProps> = ({ level, progress, levelData, rocketSettings }) => {
  // Default settings if none provided
  const defaultSettings: RocketSettings = {
    speed: 2.0,
    movementIntensity: 15,
    rotationAngle: 0,
    direction: 'diagonal-up-right',
    animationStyle: 'smooth',
    scale: 1.0,
    trailEffect: false,
    rotationSpeed: 5,
    levelCompletionTime: 15.0,
    autoProgressSpeed: 1.0,
    rocketSize: 1.0
  };

  const settings = rocketSettings || defaultSettings;

  // Calculate rocket position based on direction setting
  const rocketPosition = useMemo(() => {
    const progressRatio = Math.min(progress / 100, 1); // Progress within current level (0-1)
    
    // Calculate movement based on direction setting
    let x, y;
    
    switch (settings.direction) {
      case 'up':
        x = 50; // Stay center
        y = 90 - (progressRatio * 70);
        break;
      case 'diagonal-up-left':
        x = 80 - (progressRatio * 60); // Move from right to left
        y = 90 - (progressRatio * 70);
        break;
      case 'horizontal-right':
        x = 10 + (progressRatio * 80); // Move horizontally right
        y = 50; // Stay center vertically
        break;
      case 'horizontal-left':
        x = 90 - (progressRatio * 80); // Move horizontally left
        y = 50; // Stay center vertically
        break;
      default: // 'diagonal-up-right'
        x = 20 + (progressRatio * 60); // Move from left to right
        y = 90 - (progressRatio * 70); // Move from bottom to top
        break;
    }
    
    // Ensure smooth consistent movement across all levels
    return {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(5, Math.min(95, y))
    };
  }, [progress, settings.direction]);

  // Generate rocket animation based on settings
  const getRocketAnimation = () => {
    const intensity = settings.movementIntensity;
    const rotSpeed = settings.rotationSpeed;
    const speed = settings.speed;
    
    // Base animation values
    const baseY = [0, -intensity, 0];
    const baseX = [0, intensity * 0.8, -intensity * 0.8, 0];
    const baseRotate = [
      settings.rotationAngle, 
      settings.rotationAngle + rotSpeed, 
      settings.rotationAngle - rotSpeed, 
      settings.rotationAngle
    ];
    const baseScale = [settings.scale, settings.scale * 1.1, settings.scale];

    // Animation style variations
    let ease: "linear" | "easeIn" | "easeOut" | "easeInOut" = "easeInOut";
    let times: number[] = [0, 0.5, 1];
    
    switch (settings.animationStyle) {
      case 'bouncy':
        ease = "easeOut";
        times = [0, 0.3, 0.7, 1];
        break;
      case 'zigzag':
        ease = "linear";
        times = [0, 0.25, 0.5, 0.75, 1];
        break;
      case 'gentle':
        ease = "easeInOut";
        times = [0, 0.6, 1];
        break;
      case 'aggressive':
        ease = "easeIn";
        times = [0, 0.2, 0.8, 1];
        break;
      default: // smooth
        ease = "easeInOut";
        times = [0, 0.5, 1];
        break;
    }

    return {
      scale: baseScale,
      rotate: baseRotate,
      y: baseY,
      x: settings.animationStyle === 'zigzag' ? baseX : [0, intensity * 0.3, -intensity * 0.3, 0],
      transition: { 
        duration: speed, 
        repeat: Infinity, 
        ease,
        times
      }
    };
  };


  return (
    <motion.div
      className="rocket-container"
      style={{
        left: `${rocketPosition.x}%`,
        top: `${rocketPosition.y}%`,
      }}
      animate={getRocketAnimation()}
      initial={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2 }}
      transition={{
        position: { duration: 0.8, ease: "easeInOut" },
        opacity: { duration: 0.6, ease: "easeOut" },
        scale: { duration: 0.6, ease: "easeOut" }
      }}
    >
      {/* Real Telegram Animated Rocket Emoji */}
      <div 
        className={`telegram-emoji-rocket level-${level}`}
        style={{ 
          transform: `scale(${settings.scale}) rotate(${settings.rotationAngle}deg)`,
          transition: 'transform 0.3s ease'
        }}
      >
        <img 
          src="https://symbl-cdn.com/i/webp/a5/8a2a8469062561dd294ae305c092a8.webp" 
          alt="🚀" 
          className="rocket-emoji-image"
          style={{
            width: `${40 * settings.rocketSize}px`,
            height: `${40 * settings.rocketSize}px`,
            transition: 'width 0.3s ease, height 0.3s ease'
          }}
        />
      </div>

      {/* Customizable Trail Effect */}
      {settings.trailEffect && (
        <div 
          className="engine-trail"
          style={{
            transform: `scale(${settings.rocketSize})`,
            transition: 'transform 0.3s ease'
          }}
        >
          <div className="trail-particle" />
          <div className="trail-particle" />
          <div className="trail-particle" />
        </div>
      )}

      {/* Level-specific Effects */}
      {level === 1 && progress > 80 && (
        <div 
          className="explosion-effect"
          style={{
            transform: `scale(${settings.rocketSize})`,
            transition: 'transform 0.3s ease'
          }}
        >
          <div className="explosion-particle" />
          <div className="explosion-particle" />
          <div className="explosion-particle" />
          <div className="explosion-particle" />
          <div className="explosion-particle" />
          <div className="explosion-particle" />
        </div>
      )}
    </motion.div>
  );
};

export default Rocket;