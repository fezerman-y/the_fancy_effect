import React from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

const GlitchText: React.FC<Props> = ({ config }) => {
  return (
    <div 
      className="w-full h-full flex items-center justify-center overflow-hidden select-none"
      style={{ backgroundColor: config.bgColor }}
    >
      <div className="relative inline-block">
        <h1
          className="relative z-10 font-bold"
          style={{
            fontSize: `${config.fontSize}px`,
            color: config.textColor,
            fontFamily: config.fontFamily,
          }}
        >
          {config.text || "GLITCH_MODE"}
        </h1>
        
        {/* Glitch Layer 1 (Cyan/Red Offset) */}
        <h1
          className="absolute top-0 left-0 w-full h-full z-0 opacity-70 animate-glitch-1"
          style={{
            fontSize: `${config.fontSize}px`,
            color: '#0ff',
            fontFamily: config.fontFamily,
            clipPath: 'inset(20% 0 80% 0)',
            transform: 'translate(-2px, 2px)',
          }}
        >
          {config.text || "GLITCH_MODE"}
        </h1>

        {/* Glitch Layer 2 (Magenta/Blue Offset) */}
        <h1
          className="absolute top-0 left-0 w-full h-full z-0 opacity-70 animate-glitch-2"
          style={{
            fontSize: `${config.fontSize}px`,
            color: '#f0f',
            fontFamily: config.fontFamily,
            clipPath: 'inset(80% 0 20% 0)',
            transform: 'translate(2px, -2px)',
          }}
        >
          {config.text || "GLITCH_MODE"}
        </h1>
      </div>
      
      {/* Scanlines overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          background: 'linear-gradient(to bottom, transparent 50%, black 50%)',
          backgroundSize: '100% 4px'
        }}
      />
    </div>
  );
};

export default GlitchText;
