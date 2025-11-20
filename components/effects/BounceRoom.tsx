
import React, { useEffect, useRef } from 'react';
import { AnimationConfig } from '../../types';
import { playBoing, playThud } from '../../utils/sound';

interface Props {
  config: AnimationConfig;
}

const BounceRoom: React.FC<Props> = ({ config }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Persistent state across renders
  const state = useRef({
    x: 100,
    y: 100,
    vx: 4,
    vy: 4,
    color: config.textColor
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      if (canvas.parentElement) {
        canvas.width = canvas.parentElement.clientWidth;
        canvas.height = canvas.parentElement.clientHeight;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    // Colors to cycle through
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#00ffff', '#ff00ff', '#ffffff', '#ffaa00'];

    let animId: number;

    const draw = () => {
      // Clear
      ctx.fillStyle = config.bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const text = config.text || "BOUNCE";
      ctx.font = `bold ${config.fontSize}px ${config.fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      
      const metrics = ctx.measureText(text);
      const w = metrics.width;
      const h = config.fontSize; // approximate

      // Physics Update
      const s = state.current;
      const speedMult = config.speed / 5;
      
      s.x += s.vx * speedMult;
      s.y += s.vy * speedMult;

      // Bounce Logic
      let hit = false;
      if (s.x + w/2 > canvas.width) {
        s.x = canvas.width - w/2;
        s.vx *= -1;
        hit = true;
      } else if (s.x - w/2 < 0) {
        s.x = w/2;
        s.vx *= -1;
        hit = true;
      }

      if (s.y + h/2 > canvas.height) {
        s.y = canvas.height - h/2;
        s.vy *= -1;
        hit = true;
      } else if (s.y - h/2 < 0) {
        s.y = h/2;
        s.vy *= -1;
        hit = true;
      }

      if (hit) {
        // Change color on bounce
        s.color = colors[Math.floor(Math.random() * colors.length)];
        if (config.soundEnabled) {
           // Simple throttling isn't strictly needed for single bounces
           // Play a funny boing sound
           playBoing(); 
        }
      }

      // Draw Text
      ctx.fillStyle = s.color;
      ctx.shadowColor = s.color;
      ctx.shadowBlur = 20;
      ctx.fillText(text, s.x, s.y);

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [config]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
};

export default BounceRoom;
