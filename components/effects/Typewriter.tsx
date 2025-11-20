import React, { useState, useEffect } from 'react';
import { AnimationConfig } from '../../types';
import { motion } from 'framer-motion';

interface Props {
  config: AnimationConfig;
}

const Typewriter: React.FC<Props> = ({ config }) => {
  const [display, setDisplay] = useState('');
  const fullText = config.text || "Start typing...";

  useEffect(() => {
    let currentIndex = 0;
    setDisplay('');
    
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplay(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        // Loop
        setTimeout(() => {
            currentIndex = 0;
            setDisplay('');
        }, 2000);
      }
    }, 200 / config.speed); // Speed controls typing speed

    return () => clearInterval(interval);
  }, [fullText, config.speed]);

  return (
    <div 
      className="w-full h-full flex items-center justify-center"
      style={{ backgroundColor: config.bgColor }}
    >
      <h1
        style={{
          fontSize: `${config.fontSize}px`,
          color: config.textColor,
          fontFamily: config.fontFamily,
        }}
      >
        {display}
        <motion.span
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block ml-1 w-[0.5em] h-[1em] bg-current align-middle"
        />
      </h1>
    </div>
  );
};

export default Typewriter;
