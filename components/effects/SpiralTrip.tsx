
import React from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const SpiralTrip: React.FC<Props> = ({ config }) => {
  const text = config.text || "SPIRAL";
  const copies = 12;

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden bg-black">
      {Array.from({ length: copies }).map((_, i) => {
        const scale = 1 - (i * 0.08);
        return (
          <motion.div
            key={i}
            className="absolute flex items-center justify-center"
            animate={{
              rotate: [0, 360],
              scale: [scale, scale * 1.5, scale] // Pulse
            }}
            transition={{
              rotate: {
                duration: 20 / (config.speed * 0.5),
                repeat: Infinity,
                ease: "linear"
              },
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }
            }}
            style={{
              width: '100%',
              height: '100%',
              zIndex: copies - i
            }}
          >
            <h1
              style={{
                fontSize: `${config.fontSize * scale}px`,
                fontFamily: config.fontFamily,
                color: i === 0 ? '#ffffff' : config.textColor,
                opacity: 1 - (i * 0.08),
                textShadow: i === 0 ? `0 0 20px ${config.textColor}` : 'none'
              }}
              className="font-bold whitespace-nowrap"
            >
               {text}
            </h1>
          </motion.div>
        );
      })}
      
      {/* Tunnel effect overlay */}
      <div className="absolute inset-0 pointer-events-none" 
           style={{
             background: `radial-gradient(circle, transparent 30%, ${config.bgColor} 100%)`
           }}
      />
    </div>
  );
};

export default SpiralTrip;
