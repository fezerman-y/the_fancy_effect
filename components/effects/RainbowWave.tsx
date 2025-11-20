
import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const RainbowWave: React.FC<Props> = ({ config }) => {
  const chars = (config.text || "GROOVY").split('');

  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: config.bgColor }}
    >
      <div className="flex">
        {chars.map((char, i) => (
          <motion.span
            key={i}
            animate={{ 
              y: [-30, 30, -30],
              color: [
                "#ff0000", "#ffa500", "#ffff00", "#008000", "#0000ff", "#4b0082", "#ee82ee", "#ff0000"
              ]
            }}
            transition={{
              y: {
                duration: 30 / config.speed,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              },
              color: {
                duration: 3,
                repeat: Infinity,
                ease: "linear",
                delay: i * 0.1
              }
            }}
            className="inline-block font-black"
            style={{
              fontSize: `${config.fontSize}px`,
              fontFamily: config.fontFamily,
              whiteSpace: 'pre'
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};

export default RainbowWave;
