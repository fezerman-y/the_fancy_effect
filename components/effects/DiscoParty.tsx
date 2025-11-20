import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const DiscoParty: React.FC<Props> = ({ config }) => {
  const letters = (config.text || "PARTY TIME").split('');

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden"
      style={{ 
        // Dynamic gradient background handled by parent or overlaid here if needed
      }}
    >
      {/* Floating Disco Ball Light Effect */}
      <motion.div 
        animate={{ 
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          duration: 5, 
          repeat: Infinity, 
          ease: "linear" 
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[100vw] h-[100vw] opacity-30 pointer-events-none"
        style={{
          background: `conic-gradient(from 0deg, ${config.textColor}, transparent, ${config.textColor}, transparent, ${config.textColor})`,
          mixBlendMode: 'overlay'
        }}
      />

      <div className="flex gap-1 md:gap-2 z-10 flex-wrap justify-center px-10">
        {letters.map((char, i) => (
          <motion.span
            key={i}
            animate={{ 
              y: [-20, 20, -20],
              rotate: [-5, 5, -5],
              scale: [0.9, 1.1, 0.9],
              color: [
                 config.textColor, 
                 '#ff00ff', 
                 '#00ffff', 
                 '#ffff00', 
                 config.textColor
              ]
            }}
            transition={{
              duration: 2 / (config.speed * 0.5),
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut"
            }}
            className="inline-block font-black drop-shadow-lg select-none"
            style={{
              fontSize: `${config.fontSize}px`,
              fontFamily: config.fontFamily,
              textShadow: `4px 4px 0px #000000`
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default DiscoParty;