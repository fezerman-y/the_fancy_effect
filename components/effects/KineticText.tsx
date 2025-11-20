import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const KineticText: React.FC<Props> = ({ config }) => {
  const words = (config.text || "KINETIC TYPE").split(' ');
  
  // If only one word, repeat it to make the effect interesting
  const displayWords = words.length === 1 ? [words[0], words[0], words[0]] : words;

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden perspective-1000"
      style={{ 
        backgroundColor: config.bgColor,
      }}
    >
      <div className="relative flex flex-col items-center justify-center transform-style-3d">
        {displayWords.map((word, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 50 }}
            animate={{ 
              opacity: 1, 
              y: 0,
              scale: [1, 1.2, 1],
              skewX: [0, -10, 10, 0],
              x: i % 2 === 0 ? [-50, 0] : [50, 0]
            }}
            transition={{
              duration: 3 / config.speed, // Affected by speed
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: i * 0.2
            }}
            style={{
              fontSize: `${config.fontSize * (i === 1 ? 1.5 : 1)}px`, // Middle word larger
              color: i === 1 ? config.textColor : 'transparent',
              WebkitTextStroke: i === 1 ? '0px' : `2px ${config.textColor}`,
              fontFamily: config.fontFamily,
              lineHeight: 0.9,
              letterSpacing: '-0.05em',
              zIndex: i === 1 ? 10 : 1
            }}
            className="font-black uppercase whitespace-nowrap"
          >
            {word}
          </motion.div>
        ))}
        
        {/* Background decorative circle */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20 / config.speed, repeat: Infinity, ease: "linear" }}
          className="absolute rounded-full border-[1px] opacity-20 pointer-events-none"
          style={{
            width: `${config.fontSize * 8}px`,
            height: `${config.fontSize * 8}px`,
            borderColor: config.textColor,
            borderStyle: 'dashed'
          }}
        />
      </div>
    </div>
  );
};

export default KineticText;