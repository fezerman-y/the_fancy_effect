import React, { useState, useEffect } from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

const Spotlight: React.FC<Props> = ({ config }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="w-full h-full flex items-center justify-center overflow-hidden cursor-none relative"
      style={{ backgroundColor: '#000' }}
    >
      {/* Dimmed Background Text */}
      <h1
        className="absolute z-0 opacity-20 blur-[2px] select-none"
        style={{
          fontSize: `${config.fontSize}px`,
          color: '#333',
          fontFamily: config.fontFamily,
          textAlign: 'center',
          maxWidth: '90%'
        }}
      >
        {config.text || "SPOTLIGHT"}
      </h1>

      {/* Spotlight Layer (Masked) */}
      <div 
        className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
        style={{
            background: config.bgColor, // The "darkness"
            maskImage: `radial-gradient(circle ${config.fontSize * 2.5}px at ${mousePos.x}px ${mousePos.y}px, transparent 20%, black 100%)`,
            WebkitMaskImage: `radial-gradient(circle ${config.fontSize * 2.5}px at ${mousePos.x}px ${mousePos.y}px, transparent 20%, black 100%)`
        }}
      >
      </div>

      {/* Lit Text Layer (Behind the mask cutout) */}
       <h1
        className="absolute z-0 select-none"
        style={{
          fontSize: `${config.fontSize}px`,
          color: config.textColor,
          fontFamily: config.fontFamily,
          textAlign: 'center',
          textShadow: `0 0 20px ${config.textColor}`,
          maxWidth: '90%'
        }}
      >
        {config.text || "SPOTLIGHT"}
      </h1>

      {/* Flashlight visuals */}
      <div 
        className="pointer-events-none absolute rounded-full border-2 border-white/30"
        style={{
            left: mousePos.x,
            top: mousePos.y,
            width: config.fontSize * 3,
            height: config.fontSize * 3,
            transform: 'translate(-50%, -50%)',
            boxShadow: `0 0 30px ${config.textColor}40`
        }}
      />
    </div>
  );
};

export default Spotlight;