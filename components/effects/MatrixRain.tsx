import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

const MatrixRain: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match parent container
    const resizeCanvas = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Config
    const fontSize = config.fontSize * 0.5; // Scale down slightly for matrix columns
    const columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = [];
    
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.random() * -100; // Start above screen
    }

    const chars = config.text.length > 0 ? config.text.split('') : "01日QWERTYUIOPASDFGHJKLZXCVBNM".split('');
    
    let animationFrameId: number;

    const draw = () => {
      // Translucent black background for trail effect
      ctx.fillStyle = config.bgColor + '1A'; // Hex + alpha (approx 10% opacity)
      // Fallback if hex is standard 6 digit, append alpha. If rgba, this might fail, assuming hex for now from color picker.
      // A safer way is to use globalAlpha
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = config.bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = config.textColor; // Green text
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        
        // Draw the char
        const x = i * fontSize;
        const y = drops[i] * fontSize;
        
        // Vary the brightness randomly for "glint"
        if (Math.random() > 0.95) {
           ctx.fillStyle = '#ffffff'; 
        } else {
           ctx.fillStyle = config.textColor;
        }
        
        ctx.fillText(text, x, y);

        // Reset drop
        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }

        // Move drop
        // Speed factor
        drops[i] += (config.speed / 5); 
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default MatrixRain;
