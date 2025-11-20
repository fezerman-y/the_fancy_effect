import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const NeonSign: React.FC<Props> = ({ config }) => {
  // Calculate glow color (lighter version of text color usually, but we use text color for glow)
  const glowColor = config.textColor;

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden"
      style={{ 
        backgroundColor: config.bgColor,
        backgroundImage: `radial-gradient(circle at center, ${config.bgColor} 0%, #000000 100%)` // Vignette
      }}
    >
      <motion.h1
        initial={{ opacity: 0.5 }}
        animate={{ 
          opacity: [0.9, 1, 0.9, 1, 0.8, 1],
          textShadow: [
            `0 0 4px ${glowColor}, 0 0 10px ${glowColor}, 0 0 20px ${glowColor}`,
            `0 0 8px ${glowColor}, 0 0 20px ${glowColor}, 0 0 40px ${glowColor}`,
            `0 0 4px ${glowColor}, 0 0 10px ${glowColor}, 0 0 20px ${glowColor}`,
          ]
        }}
        transition={{
          duration: 2 / (config.speed * 0.5), // Speed affects flicker rate
          repeat: Infinity,
          repeatType: "reverse"
        }}
        className="font-bold text-center px-8 border-4 rounded-xl p-8"
        style={{
          fontSize: `${config.fontSize}px`,
          color: '#fff', // Core is white
          fontFamily: config.fontFamily,
          borderColor: glowColor,
          boxShadow: `0 0 10px ${glowColor}, inset 0 0 10px ${glowColor}`
        }}
      >
        {config.text || "NEON LIGHTS"}
      </motion.h1>
    </div>
  );
};

export default NeonSign;
