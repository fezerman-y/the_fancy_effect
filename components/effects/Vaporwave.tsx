import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';

interface Props {
  config: AnimationConfig;
}

const Vaporwave: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    let gridOffset = 0;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      // Background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0f0c29');
      gradient.addColorStop(0.5, '#302b63');
      gradient.addColorStop(1, '#24243e');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const horizon = canvas.height * 0.6;
      
      // Sun
      const sunGradient = ctx.createLinearGradient(0, horizon - 200, 0, horizon);
      sunGradient.addColorStop(0, '#ffd700');
      sunGradient.addColorStop(0.5, '#ff6b6b');
      sunGradient.addColorStop(1, '#ff00cc');
      
      ctx.fillStyle = sunGradient;
      ctx.beginPath();
      ctx.arc(canvas.width / 2, horizon - 50, 100, 0, Math.PI * 2);
      ctx.fill();

      // Sun stripes (retro feel)
      ctx.fillStyle = '#302b63'; // match bg
      for(let i = 0; i < 10; i++) {
         const h = 5 + i * 2;
         const y = horizon - 50 + (i * 12);
         if (y < horizon) {
             ctx.fillRect(canvas.width / 2 - 110, y, 220, h * 0.5);
         }
      }

      // Grid
      ctx.strokeStyle = config.textColor; // Use user color for grid
      ctx.lineWidth = 2;
      ctx.shadowBlur = 10;
      ctx.shadowColor = config.textColor;

      // Vertical perspective lines
      const centerX = canvas.width / 2;
      for (let i = -20; i <= 20; i++) {
        ctx.beginPath();
        ctx.moveTo(centerX + i * 50, horizon);
        // Perspective projection logic
        const x = centerX + (i * 50 - 0) * 4; 
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal moving lines
      gridOffset = (gridOffset + config.speed * 0.5) % 40;
      
      for (let i = 0; i < 20; i++) {
        const y = horizon + (i * 40) + gridOffset;
        // Simple perspective scaler
        const perspective = 1 + i * 0.5;
        
        if (y < canvas.height) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(canvas.width, y);
          ctx.stroke();
        }
      }
      
      // Text
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#0ff';
      ctx.fillStyle = '#fff';
      ctx.font = `italic 900 ${config.fontSize}px ${config.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      // Text Shadow Effect
      ctx.fillStyle = '#ff00cc';
      ctx.fillText(config.text || "VAPORWAVE", centerX + 4, canvas.height / 3 + 4);
      
      ctx.fillStyle = '#00ffff';
      ctx.fillText(config.text || "VAPORWAVE", centerX, canvas.height / 3);

      frameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(frameId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default Vaporwave;