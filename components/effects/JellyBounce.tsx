
import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const JellyBounce: React.FC<Props> = ({ config }) => {
  const chars = (config.text || "JELLY BEAN").split('');

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden"
    >
      <div className="flex flex-wrap justify-center px-10">
        {chars.map((char, i) => (
          <motion.span
            key={i}
            initial={{ scaleY: 1, scaleX: 1 }}
            animate={{ 
              scaleY: [1, 0.6, 1.4, 0.8, 1.2, 1],
              scaleX: [1, 1.4, 0.6, 1.2, 0.8, 1],
              y: [0, 10, -20, 5, -10, 0],
              rotate: [0, -10, 10, -5, 5, 0]
            }}
            transition={{
              duration: 2 / (config.speed * 0.3),
              repeat: Infinity,
              repeatDelay: 1,
              delay: i * 0.05,
              ease: "easeInOut"
            }}
            whileHover={{
                scale: 1.5,
                rotate: Math.random() * 20 - 10,
                transition: { duration: 0.2 }
            }}
            className="inline-block font-black cursor-pointer"
            style={{
              fontSize: `${config.fontSize}px`,
              fontFamily: config.fontFamily,
              color: config.textColor,
              // Adding a "shine" to look like jelly
              textShadow: '2px 2px 0px rgba(255,255,255,0.3)'
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default JellyBounce;
