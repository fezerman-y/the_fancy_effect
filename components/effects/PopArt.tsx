
import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const PopArt: React.FC<Props> = ({ config }) => {
  const colors = [
    { bg: '#FF0000', text: '#FFFF00' },
    { bg: '#00FF00', text: '#FF00FF' },
    { bg: '#0000FF', text: '#FFA500' },
    { bg: '#FFFF00', text: '#000000' },
  ];

  return (
    <div className="w-full h-full grid grid-cols-2 grid-rows-2">
      {colors.map((theme, i) => (
        <div 
          key={i} 
          className="flex items-center justify-center overflow-hidden relative"
          style={{ backgroundColor: theme.bg }}
        >
          <motion.h1
            animate={{ scale: [1, 1.1, 1], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
            transition={{ duration: 20 / config.speed, repeat: Infinity }}
            className="font-bold text-center"
            style={{
              fontSize: `${config.fontSize * 0.7}px`, // Slightly smaller to fit 4
              color: theme.text,
              fontFamily: config.fontFamily,
              lineHeight: 1
            }}
          >
            {config.text || "POP!"}
          </motion.h1>
          
          {/* Halftone Pattern Overlay */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{
                backgroundImage: 'radial-gradient(circle, black 2px, transparent 2.5px)',
                backgroundSize: '8px 8px'
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default PopArt;
